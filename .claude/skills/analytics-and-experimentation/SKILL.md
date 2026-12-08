---
name: analytics-and-experimentation
description: Define funnel metrics and event tracking, build dashboards and run A/B tests without leaking health data. Use for metrics, dashboards, experiments or data questions.
---

# Analytics and experimentation

## Funnel metrics (targets from docs/06)
| Stage | Metric | Early target |
|---|---|---|
| Acquisition | CAC by channel | ≤ $30 |
| Activation | Log workout + meal + recovery item in 72 h | ≥ 40% |
| Conversion | Trial-to-paid | ≥ 40% |
| Retention | Day-30 / day-90 active | ≥ 30% / ≥ 20% |
| Engagement | Logged days/week; weekly report opens | ≥ 4 / ≥ 60% |
| Revenue | MRR, ARPU, refunds | Refunds < 5% |

## Event taxonomy
`object_action` names (set_logged, meal_logged, sauna_session_logged, report_viewed). Properties: no raw health values sent to third-party tools; use self-hosted or pseudonymized analytics.

## A/B tests
Hypothesis → primary metric → guardrails → sample size/power → fixed duration → analyze once. No experiments on safety rules.
