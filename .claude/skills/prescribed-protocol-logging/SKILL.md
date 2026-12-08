---
name: prescribed-protocol-logging
description: Rules and data design for logging a prescribed medication or peptide protocol exactly as the prescriber ordered, with clinician export and no dose calculation. Use when designing, building or reviewing the protocol log feature.
---

# Prescribed protocol logging

## Principle
The app is a **logbook**, not an advisor. The user types what their prescriber ordered; we store and remind, never compute or suggest.

## Fields
| Field | Notes |
|---|---|
| Compound (as prescribed) | Free text, normalized via RxNorm when possible |
| Prescriber (optional) | Name or clinic |
| Dose as written | User-entered text, never calculated |
| Schedule | User-entered; reminders allowed |
| Start / stop dates | |
| Administration log | Timestamp, site (optional), notes |
| Side effects / how I feel | Free text + simple scale |

## Must not
- Reconstitution, unit or syringe calculators (App Store guideline 1.4.2 risk)
- Dose suggestions, titration advice or "typical dose" hints
- Vendor, price or sourcing info

## Must
- Onboarding confirmation: "This protocol was prescribed by a licensed clinician."
- On-device storage by default; separate, explicit consent before any cloud sync (MHMDA).
- Export to PDF/CSV "for your clinician".
- Feature flag so the module can ship off for App Store review.
- Side-effect entries that match red flags trigger the safety-screening message.
