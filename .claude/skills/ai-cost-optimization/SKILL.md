---
name: ai-cost-optimization
description: Track and reduce AI model spend per user through routing, prompt caching, batching and output limits while holding quality. Use when AI costs rise or when designing AI features.
---

# AI cost optimization

## Targets
Blended ≤ ~$0.70 per active user/month; alert at $1.00.

## Levers (cheapest first)
1. Prompt caching (stable prefix first)
2. Trim inputs: send summaries, not raw history
3. Route by task: Haiku 5.5 for parsing, Sonnet 5.5 for coaching, Opus 5.5 only for weekly reports and evidence
4. Batch API (50% off) for non-urgent jobs
5. Structured outputs to avoid retries
6. Cap output length per task

## Tracking
Log tokens and cost per request with agent, model and user cohort. Weekly report: cost per active user, per feature, cache hit rate, top spenders. Judge cost per completed task, not per request.
