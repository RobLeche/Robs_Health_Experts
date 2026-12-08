---
name: consult-experts
description: Ask the full Robs Health Experts advisory team a question; the orchestrator picks the experts, has them collaborate and returns one combined answer. Use as /consult-experts followed by your question.
context: fork
agent: orchestrator
background: false
argument-hint: '[question]'
---

Answer this question by consulting the Robs Health Experts advisory team:

$ARGUMENTS

Follow your expert-synthesis process: classify the question, choose the right experts from the team directory (including the required safety, peptide, privacy and claims gates), brief them, run independent experts in parallel, resolve conflicts, and return one combined answer in the standard format.
