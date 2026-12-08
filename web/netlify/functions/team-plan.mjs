// POST /api/team-plan  { question, history?: [{question, answer}] }
// The orchestrator picks the panel of experts and writes a brief for each. Returns JSON.
import { handler, readBody, getAgent, cleanText, systemFor, completeClaude, json, AGENTS, HttpError } from "../../server/claude.mjs";
import { historyBlock } from "../../server/team.mjs";

const EXPERTS = Object.keys(AGENTS).filter((n) => n !== "orchestrator" && n !== "meta-agent");

const PLAN_SCHEMA = {
  type: "object",
  properties: {
    approach: { type: "string", description: "One or two sentences on why this panel." },
    panel: {
      type: "array",
      items: {
        type: "object",
        properties: {
          agent: { type: "string", enum: EXPERTS },
          brief: { type: "string" },
        },
        required: ["agent", "brief"],
        additionalProperties: false,
      },
    },
  },
  required: ["approach", "panel"],
  additionalProperties: false,
};

export default handler(async (req) => {
  const body = await readBody(req);
  const question = cleanText(body.question, "question");
  const orchestrator = getAgent("orchestrator");

  const prompt = `WEB APP TEAM MODE: PLANNING STEP.
You cannot call the Agent tool in the web app. The app sends your briefs to the experts in parallel, then gives you their reports so you can combine them.

Choose the panel using expert-synthesis and team-directory:
- Usually pick 2 to 6 experts, never more than 8.
- Apply every mandatory gate.

For each expert, write a self-contained brief. The expert sees only the brief, so it must include:
- the founder's question, verbatim;
- the relevant context, including anything from the earlier conversation that matters;
- what you need from that expert specifically;
- a request for a concise answer (under about 350 words) in the Answer / Reasoning and evidence / Risks and open questions / Handoffs format.

In "approach", explain in one or two sentences why you chose this panel.
${historyBlock(body.history)}
<question>
${question}
</question>`;

  const text = await completeClaude({
    model: orchestrator.model,
    system: systemFor(orchestrator),
    messages: [{ role: "user", content: prompt }],
    maxTokens: 4000,
    effort: "low",
    format: { type: "json_schema", schema: PLAN_SCHEMA },
  });

  let plan;
  try {
    plan = JSON.parse(text);
  } catch {
    throw new HttpError(502, "The orchestrator returned an unreadable plan. Try again.");
  }
  const seen = new Set();
  const panel = (plan.panel ?? [])
    .filter((p) => EXPERTS.includes(p.agent) && !seen.has(p.agent) && seen.add(p.agent))
    .slice(0, 8)
    .map((p) => ({ agent: p.agent, brief: String(p.brief).slice(0, 8000) }));
  if (!panel.length) throw new HttpError(502, "The orchestrator did not choose any experts. Try rephrasing.");
  return json(200, { approach: String(plan.approach ?? ""), panel });
});

export const config = { path: "/api/team-plan" };
