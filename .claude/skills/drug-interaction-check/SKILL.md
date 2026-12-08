---
name: drug-interaction-check
description: Check medication and supplement interactions and combined risks (for example diuretics, blood-pressure drugs, GLP-1s, alcohol with sauna or deficits) using RxNorm, DailyMed, openFDA and cited supplement data. Use when a user's medications or supplements matter to advice.
---

# Drug and supplement interaction check

## Steps
1. **Normalize names** with RxNorm (brand → generic, RxCUI).
2. **Read the label** in DailyMed: warnings, interactions, adverse reactions.
3. **Check signals** in openFDA adverse events (signals, not proof).
4. **Supplements:** Verified Supplement Data (drug–nutrient interactions with PubMed citations).
5. **Combine with our contexts:**
   - Heat exposure: diuretics, some blood-pressure drugs, alcohol and dehydrating GI side effects (common with GLP-1s) can raise heat and dehydration risk.
   - Calorie deficits: insulin or other glucose-lowering drugs and low intake (hypoglycemia risk).
   - Training: drugs affecting heart rate change how HR zones and HRV should be read.

## Output
| Item | Interaction / concern | Severity (info / caution / avoid) | Source |
|---|---|---|---|

Always end with: "Confirm with your pharmacist or prescriber before changing anything." Never tell a user to start, stop or change a medication.
