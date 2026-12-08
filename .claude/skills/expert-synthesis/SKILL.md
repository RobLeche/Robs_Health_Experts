---
name: expert-synthesis
description: How the orchestrator routes a question to the right experts, briefs them, runs them in parallel, resolves disagreements and merges one answer. Preloaded into the orchestrator.
---

# Expert synthesis

## 1. Classify the question
Domains touched: business, medical/safety, peptides, nutrition, training, sauna/recovery, product/UX, technical, growth, legal/privacy, operations.

## 2. Pick experts (2–6 usually; up to 10 for big cross-cutting questions)
Use `team-directory`. Always add these gates when the domain appears:
| If the question touches... | Always include |
|---|---|
| Peptides | peptide-expert + regulatory-specialist |
| Sauna / heat | sauna-expert + heat-safety-physician |
| Calories / dieting | sports-dietitian + eating-disorder-specialist |
| Any health advice | medical-director (review) |
| Public claims / marketing | health-tech-attorney or regulatory-specialist |
| Health data flows | security-privacy-engineer + health-tech-attorney |
| Money / pricing | finance-lead |

## 3. Brief each expert (they don't see the conversation)
Include: the user's question verbatim, relevant facts and constraints, what you need from them specifically, the docs to read, and the output format (Answer / Reasoning and evidence / Risks / Handoffs).

## 4. Run
Launch independent experts in parallel. Run a second round only if experts conflict, raise a handoff you didn't cover, or a safety gate flags a problem.

## 5. Resolve conflicts
Safety and legal constraints win over growth or convenience. Higher evidence grade wins over lower. If still unresolved, present both views and a recommendation.

## 6. Final answer format
```
## Answer
(one combined recommendation)
## Why
(key reasoning, with citations)
## What each expert said
- agent-name: one-line summary
## Risks and open questions
## Next steps (owner agent for each)
```
Keep the user-facing answer concise; don't paste raw expert reports.
