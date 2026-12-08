// POST /api/team-synthesize  { question, approach, reports: [{agent, text}], history? }
// The orchestrator merges the experts' reports into one combined answer. Streams NDJSON.
import { handler, readBody, getAgent, cleanText, systemFor, streamClaude, AGENTS, HttpError } from "../../server/claude.mjs";
import { historyBlock, escapeAttr } from "../../server/team.mjs";

export default handler(async (req) => {
  const body = await readBody(req);
  const question = cleanText(body.question, "question");
  const orchestrator = getAgent("orchestrator");
  const reports = (Array.isArray(body.reports) ? body.reports : [])
    .filter((r) => r && Object.hasOwn(AGENTS, r.agent))
    .slice(0, 8);
  if (!reports.length) throw new HttpError(400, "No expert reports to combine.");

  const reportText = reports
    .map((r) => {
      const a = AGENTS[r.agent];
      const text = typeof r.text === "string" && r.text.trim() ? r.text.slice(0, 12_000) : "(no report: this expert failed or timed out)";
      return `<expert-report agent="${escapeAttr(r.agent)}" name="${escapeAttr(a.firstName)}" role="${escapeAttr(a.title)}">\n${text}\n</expert-report>`;
    })
    .join("\n\n");

  const prompt = `WEB APP TEAM MODE: SYNTHESIS STEP.
Your panel has reported. Combine their reports into one answer for the founder, following expert-synthesis.

Use these sections: Answer, Why, What each expert said, Risks, Next steps.
- Name each expert as "First name (agent-name)".
- Resolve conflicts with safety first, and show any disagreement you can't resolve.
- Remove any peptide dose, cycle, source or vendor detail, and say that you removed it.
- If an expert's report is missing or was cut off, say so.
${historyBlock(body.history)}
<question>
${question}
</question>

<panel-approach>
${String(body.approach ?? "").slice(0, 2000)}
</panel-approach>

${reportText}`;

  return streamClaude({
    model: orchestrator.model,
    system: systemFor(orchestrator),
    messages: [{ role: "user", content: prompt }],
    maxTokens: 5000,
    effort: "medium",
  });
});

export const config = { path: "/api/team-synthesize" };
