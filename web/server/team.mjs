// Helpers shared by the team-plan and team-synthesize functions.
export function escapeAttr(s) {
  return String(s).replace(/[&"<>]/g, (c) => ({ "&": "&amp;", '"': "&quot;", "<": "&lt;", ">": "&gt;" })[c]);
}

// Earlier team questions and combined answers, so follow-up questions keep their context.
export function historyBlock(history) {
  if (!Array.isArray(history) || !history.length) return "";
  const turns = history
    .slice(-3)
    .filter((h) => typeof h?.question === "string" && typeof h?.answer === "string")
    .map((h) => `<turn>\n<founder>${h.question.slice(0, 4000)}</founder>\n<combined-answer>${h.answer.slice(0, 6000)}</combined-answer>\n</turn>`);
  return turns.length ? `\n<earlier-conversation>\n${turns.join("\n")}\n</earlier-conversation>\n` : "";
}
