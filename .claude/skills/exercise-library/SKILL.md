---
name: exercise-library
description: 'Maintain the exercise database: muscles worked, equipment, form cues, contraindication tags and ranked alternatives. Use when choosing, swapping or describing exercises.'
---

# Exercise library

## Schema
| Field | Example |
|---|---|
| id, name, aliases | `barbell-back-squat`, "back squat" |
| primary / secondary muscles | quads, glutes / adductors, erectors |
| pattern | squat, hinge, push, pull, carry, core |
| equipment | barbell, rack |
| level | beginner / intermediate / advanced |
| form cues | max 3 short cues |
| contraindication tags | knee pain, low-back pain, shoulder impingement |
| media | licensed video/GIF id |

## Sources
Open datasets (wger, free-exercise-db; check licenses), `musclesworked-mcp` for muscle mapping and overlap-ranked alternatives (see `docs/05-free-plugins-apis.md`).

## Swap rules
Rank alternatives by: same pattern → muscle overlap → available equipment → lower joint stress for tagged issues. Always return 2–3 options.

## Cue style
Imperative, concrete, ≤8 words each: "Brace before you descend." Avoid jargon unless the user is advanced.
