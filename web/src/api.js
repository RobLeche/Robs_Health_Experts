// Browser-side calls to the Netlify Functions. No API key ever lives here.
const PASS_KEY = "rhe-passcode";

export class PasscodeError extends Error {}

export const getPasscode = () => localStorage.getItem(PASS_KEY) ?? "";
export const setPasscode = (v) => localStorage.setItem(PASS_KEY, v);

function headers() {
  const h = { "content-type": "application/json" };
  const p = getPasscode();
  if (p) h["x-app-passcode"] = p;
  return h;
}

async function post(url, body) {
  const res = await fetch(url, { method: "POST", headers: headers(), body: JSON.stringify(body) });
  if (res.status === 401) throw new PasscodeError("Passcode required.");
  if (!res.ok) {
    let msg = `Request failed (${res.status}).`;
    try {
      msg = (await res.json()).error ?? msg;
    } catch {
      /* not JSON */
    }
    if (res.status === 404) msg = "The API functions were not found. Run the app with `netlify dev` or deploy it to Netlify.";
    throw new Error(msg);
  }
  return res;
}

// Read a newline-delimited JSON stream and call onEvent for each event.
async function stream(url, body, onEvent) {
  const res = await post(url, body);
  const reader = res.body.getReader();
  const decoder = new TextDecoder();
  let buf = "";
  for (;;) {
    const { value, done } = await reader.read();
    if (done) break;
    buf += decoder.decode(value, { stream: true });
    let i;
    while ((i = buf.indexOf("\n")) >= 0) {
      const line = buf.slice(0, i).trim();
      buf = buf.slice(i + 1);
      if (line) onEvent(JSON.parse(line));
    }
  }
  if (buf.trim()) onEvent(JSON.parse(buf));
}

export const askAgent = (agent, messages, onEvent, mode = "single") =>
  stream("/api/chat", { agent, messages, mode }, onEvent);

export const planTeam = async (question, history) =>
  (await post("/api/team-plan", { question, history })).json();

export const synthesizeTeam = (payload, onEvent) => stream("/api/team-synthesize", payload, onEvent);
