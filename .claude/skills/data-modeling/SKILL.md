---
name: data-modeling
description: Design the database schema joining workouts, sets, foods, sauna sessions, wearable metrics, protocol logs, consents and AI recommendations. Use for schema, data model or analytics-table design.
---

# Data modeling

## Core entities
| Entity | Key fields |
|---|---|
| user / profile | id, age band, screening flags, units, timezone |
| consent_record | purpose, granted_at, revoked_at, version |
| workout_session / set | exercise_id, reps, load_kg, rir, timestamp |
| food_log / food_item | source (usda/off/estimate), source_id, grams, nutrients, confidence |
| sauna_session | type, temp_c, duration_min, humidity, rounds, cold_exposure, heat_dose |
| wearable_daily_metric | source, date, hrv_ms, rhr_bpm, sleep_min, strain |
| protocol_log | compound_text, dose_text (user-entered), schedule, entries (on-device default) |
| recommendation | agent, model, inputs_ref, output, sources, safety_check_result |

## Rules
- Store SI units; convert at display.
- Every row has provenance (manual, device, estimate) and created/updated timestamps.
- Sensitivity class per table (standard / health / highly sensitive) drives encryption and access.
- Row-level security per user. Soft delete plus hard-delete job for deletion requests.
- Analytics tables are aggregated or pseudonymized; no raw health data to third parties.
