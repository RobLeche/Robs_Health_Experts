---
name: llm-agent-engineering
description: 'Build the in-product Claude agent team: model routing, prompts, tools, prompt caching, structured outputs, batch jobs and the safety guard pass. Use for AI agent design or implementation.'
---

# LLM agent engineering

## Routing (prices per 1M tokens, Anthropic API, Nov 2026)
| Work | Model | Input / output |
|---|---|---|
| Parsing meals, voice set logs, normalization (~70%) | `claude-haiku-5-5` | $0.10 / $0.50 |
| Daily coaching, plan adjustments (~25%) | `claude-sonnet-5-5` | $2 / $10 |
| Weekly cross-domain report, peptide evidence (~5%) | `claude-opus-5-5` | $4 / $20 |

## Patterns
- **Prompt caching:** stable system prompt, tool definitions, user profile block first; volatile logs last.
- **Structured outputs** for every logging and parsing call.
- **Safety guard pass:** a separate check (safety-screening rules + claim language) before any health output reaches the user.
- **Batch API** (50% off) for weekly reports and evidence refreshes.
- Store each recommendation with inputs, model, sources and guard result.
- Send the minimum health data needed in each prompt.
- Check current API behavior (thinking, tool_choice, refusals) in the `claude-api` reference before coding.

## Prompt rules for product agents
Restate the five non-negotiable rules (robs-health-context), cite sources, explain why, and return structured output.
