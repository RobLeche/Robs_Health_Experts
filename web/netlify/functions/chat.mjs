// POST /api/chat  { agent: "<agent-name>", messages: [{role, content}], mode?: "single" | "team" }
// Streams one agent's answer. "team" mode is used for the experts in an "Ask the whole team" run.
import { handler, readBody, getAgent, cleanMessages, systemFor, streamClaude } from "../../server/claude.mjs";

export default handler(async (req) => {
  const body = await readBody(req);
  const agent = getAgent(body.agent);
  const team = body.mode === "team";
  return streamClaude({
    model: agent.model,
    system: systemFor(agent),
    messages: cleanMessages(body.messages),
    // Team reports are short and fast so several experts finish inside the time limit.
    maxTokens: team ? 3000 : 6000,
    effort: team ? "low" : "medium",
  });
});

export const config = { path: "/api/chat" };
