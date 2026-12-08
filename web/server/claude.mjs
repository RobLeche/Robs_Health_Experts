// Shared server-side helpers for the Netlify Functions. Runs only on Netlify, never in the browser.
import Anthropic from "@anthropic-ai/sdk";
import { timingSafeEqual } from "node:crypto";
import { SHARED_PROMPT, AGENTS } from "./generated/agents-data.mjs";

export { AGENTS };

// Agent files use model aliases; map them to Claude API model IDs.
export const MODEL_IDS = {
  opus: "claude-opus-5-5",
  sonnet: "claude-sonnet-5-5",
  haiku: "claude-haiku-5-5",
};

// Netlify stops synchronous and streaming functions at 60 s. Stop generating a little before that
// so the browser always gets a clean ending instead of a dropped connection.
const TIME_BUDGET_MS = 52_000;

const LIMITS = { maxMessages: 40, maxChars: 20_000 };

let client;
function getClient() {
  // The key comes only from the ANTHROPIC_API_KEY environment variable set in Netlify.
  if (!process.env.ANTHROPIC_API_KEY) {
    throw new HttpError(500, "ANTHROPIC_API_KEY is not set in the Netlify environment variables.");
  }
  client ??= new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY, maxRetries: 1 });
  return client;
}

export class HttpError extends Error {
  constructor(status, message) {
    super(message);
    this.status = status;
  }
}

export function json(status, body) {
  return new Response(JSON.stringify(body), { status, headers: { "content-type": "application/json" } });
}

// Optional shared passcode: if APP_PASSCODE is set in Netlify, every request must send it.
export function checkPasscode(req) {
  const expected = process.env.APP_PASSCODE;
  if (!expected) return;
  const got = req.headers.get("x-app-passcode") ?? "";
  const a = Buffer.from(got), b = Buffer.from(expected);
  if (a.length !== b.length || !timingSafeEqual(a, b)) throw new HttpError(401, "Passcode required.");
}

export async function readBody(req) {
  if (req.method !== "POST") throw new HttpError(405, "Use POST.");
  try {
    return await req.json();
  } catch {
    throw new HttpError(400, "Body must be JSON.");
  }
}

export function getAgent(name) {
  const agent = typeof name === "string" && Object.hasOwn(AGENTS, name) ? AGENTS[name] : null;
  if (!agent) throw new HttpError(400, `Unknown agent: ${String(name).slice(0, 60)}`);
  return agent;
}

// Validate a chat history from the browser: alternating user/assistant strings, starting and ending with user.
export function cleanMessages(messages) {
  if (!Array.isArray(messages) || messages.length === 0) throw new HttpError(400, "messages must be a non-empty array.");
  const recent = messages.slice(-LIMITS.maxMessages);
  if (recent[0]?.role !== "user") recent.shift();
  const out = recent.map((m, i) => {
    const role = i % 2 === 0 ? "user" : "assistant";
    if (m?.role !== role || typeof m.content !== "string" || !m.content.trim()) {
      throw new HttpError(400, "messages must alternate user/assistant text, starting with user.");
    }
    return { role, content: m.content.slice(0, LIMITS.maxChars) };
  });
  if (out.at(-1).role !== "user") throw new HttpError(400, "The last message must be from the user.");
  return out;
}

export function cleanText(s, field) {
  if (typeof s !== "string" || !s.trim()) throw new HttpError(400, `${field} is required.`);
  return s.slice(0, LIMITS.maxChars);
}

// System prompt: shared project context first (identical for every agent, so one cache entry
// serves the whole team per model), then the agent's own prompt, skills and knowledge.
export function systemFor(agent) {
  return [
    { type: "text", text: SHARED_PROMPT, cache_control: { type: "ephemeral" } },
    { type: "text", text: agent.system, cache_control: { type: "ephemeral" } },
  ];
}

function requestParams({ model, system, messages, maxTokens, effort, format }) {
  const modelId = MODEL_IDS[model] ?? MODEL_IDS.sonnet;
  const outputConfig = { effort };
  if (format) outputConfig.format = format;
  const params = { model: modelId, max_tokens: maxTokens, system, messages, output_config: outputConfig };
  // Opus 5.5 and Sonnet 5.5 support server-side refusal fallbacks; Haiku 5.5 does not.
  if (model !== "haiku") {
    params.betas = ["server-side-fallback-2026-07-01"];
    params.fallbacks = "default";
  }
  return params;
}

function errorMessage(err) {
  if (err instanceof HttpError) return err.message;
  if (err instanceof Anthropic.AuthenticationError) return "The Anthropic API key was rejected. Check ANTHROPIC_API_KEY in Netlify.";
  if (err instanceof Anthropic.RateLimitError) return "Rate limited by the Anthropic API. Wait a moment and try again.";
  if (err instanceof Anthropic.BadRequestError) return `The Anthropic API rejected the request: ${err.message}`;
  if (err instanceof Anthropic.APIError) return `Anthropic API error ${err.status ?? ""}: ${err.message}`;
  return "Unexpected server error.";
}

/**
 * Stream a Claude response to the browser as newline-delimited JSON events:
 *   {"type":"status","text":"thinking"}  model is reasoning before it writes
 *   {"type":"text","text":"..."}         answer text, in order
 *   {"type":"notice","text":"..."}       fallback model used, refusal, or time limit reached
 *   {"type":"done","model":"...","stopReason":"...","usage":{...}}
 *   {"type":"error","message":"..."}
 */
export function streamClaude(opts) {
  const encoder = new TextEncoder();
  const body = new ReadableStream({
    async start(controller) {
      const send = (event) => controller.enqueue(encoder.encode(JSON.stringify(event) + "\n"));
      let stream;
      const timer = setTimeout(() => {
        send({ type: "notice", text: "Stopped at the server time limit. Ask me to continue if you want the rest." });
        stream?.abort();
      }, TIME_BUDGET_MS);
      try {
        stream = getClient().beta.messages.stream(requestParams(opts));
        for await (const event of stream) {
          if (event.type === "content_block_start") {
            if (event.content_block.type === "thinking") send({ type: "status", text: "thinking" });
            if (event.content_block.type === "fallback") {
              send({ type: "notice", text: `Answer continued on ${event.content_block.to?.model ?? "a fallback model"} after a safety decline.` });
            }
          } else if (event.type === "content_block_delta" && event.delta.type === "text_delta") {
            send({ type: "text", text: event.delta.text });
          }
        }
        const final = await stream.finalMessage();
        if (final.stop_reason === "refusal") send({ type: "notice", text: "The model declined to answer this request." });
        if (final.stop_reason === "max_tokens") send({ type: "notice", text: "Reached the length limit. Ask me to continue for more." });
        send({ type: "done", model: final.model, stopReason: final.stop_reason, usage: final.usage });
      } catch (err) {
        if (!(err instanceof Anthropic.APIUserAbortError)) {
          console.error(err);
          send({ type: "error", message: errorMessage(err) });
        } else {
          send({ type: "done", stopReason: "time_limit" });
        }
      } finally {
        clearTimeout(timer);
        controller.close();
      }
    },
  });
  return new Response(body, {
    headers: { "content-type": "application/x-ndjson; charset=utf-8", "cache-control": "no-store" },
  });
}

/** Run a request to completion and return its text (used for the structured team plan). */
export async function completeClaude(opts) {
  const stream = getClient().beta.messages.stream(requestParams(opts));
  const timer = setTimeout(() => stream.abort(), TIME_BUDGET_MS);
  try {
    const final = await stream.finalMessage();
    if (final.stop_reason === "refusal") throw new HttpError(422, "The orchestrator declined to plan this question.");
    return final.content.filter((b) => b.type === "text").map((b) => b.text).join("");
  } catch (err) {
    if (err instanceof Anthropic.APIUserAbortError) throw new HttpError(504, "Planning took too long. Try a shorter question.");
    if (err instanceof HttpError) throw err;
    console.error(err);
    throw new HttpError(502, errorMessage(err));
  } finally {
    clearTimeout(timer);
  }
}

/** Wrap a handler so thrown HttpErrors become JSON responses. */
export function handler(fn) {
  return async (req, context) => {
    try {
      checkPasscode(req);
      return await fn(req, context);
    } catch (err) {
      if (err instanceof HttpError) return json(err.status, { error: err.message });
      console.error(err);
      return json(500, { error: errorMessage(err) });
    }
  };
}
