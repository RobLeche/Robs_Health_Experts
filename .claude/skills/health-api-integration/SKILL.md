---
name: health-api-integration
description: Connect wearable, nutrition and medical-data APIs and MCP servers (Apple Health, Health Connect, WHOOP, Oura, Garmin, Fitbit, Withings, Strava, USDA, Open Food Facts, openFDA) using official APIs in production. Use for any integration work.
---

# Health API integration

## Source table (details in docs/05-free-plugins-apis.md)
| Source | Access | Notes |
|---|---|---|
| Apple HealthKit | On-device | iOS only; permissions per data type |
| Health Connect / Google Health API | On-device / OAuth | Google Fit APIs are being replaced; check status |
| WHOOP, Oura, Fitbit, Withings, Strava | OAuth developer programs | Official APIs; user's own account |
| Garmin | Garmin Connect Developer Program | Apply; unofficial wrappers are reference only |
| USDA FoodData Central | Free key | Nutrient truth |
| Open Food Facts | No key, ODbL | Barcodes; attribution |
| openFDA, DailyMed, RxNorm, PubMed, ClinicalTrials.gov | Free | Evidence and safety |
| FindSaunaPlunge | Free | Venue data |

## Patterns
- Adapter per source → normalized internal schema (units, timezone, provenance)
- Tokens encrypted server-side; refresh handling; revoke on disconnect
- Webhooks where offered; otherwise scheduled pulls within rate limits
- Read every ToS for commercial use and health-data restrictions before shipping
- MCP servers in docs/05 are great for agent prototyping; production uses official APIs
