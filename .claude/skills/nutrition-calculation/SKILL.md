---
name: nutrition-calculation
description: Calculate energy needs, macro and protein targets, safe deficit rates and minimum floors for lifters and GLP-1 users. Use for calorie targets, macro plans, cutting/bulking questions or nutrition logic in the app.
---

# Nutrition calculation

## Energy
- **BMR (Mifflin-St Jeor):** men `10×kg + 6.25×cm − 5×age + 5`; women `10×kg + 6.25×cm − 5×age − 161`.
- **TDEE** = BMR × activity factor (1.2 sedentary → 1.9 very active). Prefer adaptive TDEE from logged intake and weight trend after 2–3 weeks (MacroFactor-style).
- Always show a **range** and the assumptions.

## Targets (defaults; sports-dietitian owns final values)
| Goal | Default |
|---|---|
| Fat loss | Deficit for ~0.5–1% bodyweight/week |
| Muscle gain | Surplus ~5–10% over TDEE; ~0.25–0.5% bodyweight/week |
| Protein (resistance-trained) | 1.6–2.2 g/kg/day (ISSN position range); top of range in a deficit |
| GLP-1 users | Prioritize protein and resistance training; target set by sports-dietitian; prescriber guidance wins |

## Floors and blocks *(sign-off)*
- Don't recommend below ~1,200 kcal/day (women) or ~1,500 kcal/day (men) without clinician supervision.
- Eating-disorder flag → no numbers; route to `eating-disorder-specialist` rules.
- Under 18 or pregnant → no deficit plans.

## Output
State inputs, formula, result range, target, and what to watch (energy, performance, hunger, weight trend).
