---
name: program-design
description: Write periodized strength and hypertrophy programs (sets, reps, load progression, deloads, exercise swaps) that adapt to recovery data. Use for workout plans, splits, progression logic or the Training Programmer agent.
---

# Program design

## Needs analysis
Goal (strength / hypertrophy / recomposition / general), experience, days per week, session length, equipment, injuries (ask `physical-therapist`), recovery context (sleep, HRV, sauna, deficit).

## Defaults (adjust with judgment)
| Variable | Default |
|---|---|
| Weekly hard sets per muscle (hypertrophy) | ~10–20; beginners at the low end |
| Strength rep range | 1–6 on main lifts; hypertrophy 6–15+ |
| Effort | RIR 1–3 on most sets; RPE 6–9 |
| Progression | Double progression (reps, then load) or small weekly load jumps |
| Deload | Every 4–8 weeks, or when recovery flags persist |
| Split | 2–3 days full body; 4 upper/lower; 5–6 PPL or body-part |

## Recovery-based autoregulation
| Recovery status (from wearable-data-analysis) | Adjustment |
|---|---|
| Green | Plan as written |
| Yellow | Keep intensity, cut volume ~20–30% |
| Red (or red-flag symptoms) | Technique or mobility day / rest; safety-screening first |

Sauna and training: schedule heat after training or on separate days; never stack long heat sessions before heavy lifting. Coordinate with `heat-exposure-protocols`.

## Output format
Table per day: exercise | sets × reps | load/RIR | rest | progression rule | swap options. Add a 1-paragraph "why".
