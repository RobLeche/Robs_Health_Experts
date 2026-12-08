---
name: wearable-data-analysis
description: Interpret HRV, resting heart rate, sleep and strain data against personal baselines and turn them into a recovery status. Use for WHOOP, Oura, Garmin, Apple Watch or Fitbit data questions and recovery scoring.
---

# Wearable data analysis

## Baselines
- Personal rolling baseline: 28-day mean and SD per metric (HRV, RHR, sleep duration, sleep efficiency).
- Flag days as z-scores vs baseline. Need 7+ days of data before scoring.
- Don't compare absolute values across devices (WHOOP, Oura, Garmin and Apple measure HRV differently).

## Recovery status (draft)
| Status | Rule of thumb |
|---|---|
| Green | HRV ≥ baseline − 0.5 SD and RHR ≤ baseline + 0.5 SD, sleep ≥ 7 h |
| Yellow | One metric outside range, or sleep < 6.5 h |
| Red | Two+ metrics outside 1 SD, or illness/red-flag symptoms reported |

## Correlations
Use lag-aware comparisons (sauna or alcohol today → HRV tonight/tomorrow). Report effect sizes and n; say "in your data" and avoid causal claims.

## Limits
Wearables are not medical devices for diagnosis. Abnormal patterns (very high RHR at rest, irregular rhythm notifications) → suggest seeing a clinician.
