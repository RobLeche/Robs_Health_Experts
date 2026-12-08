---
name: system-architecture
description: Choose the stack, services and data flows for the app, backend, AI agents and integrations, documented as architecture decision records. Use for architecture, stack or scalability decisions.
---

# System architecture

## Baseline (from docs/04 and docs/05; revisit with ADRs)
| Layer | Default choice |
|---|---|
| Mobile | Cross-platform (React Native/Expo) or native; must access HealthKit and Health Connect |
| Web | Static/SSR marketing site + calculators (Netlify, Vercel or Cloudflare) |
| Backend | Supabase (Postgres, auth, row-level security, edge functions) |
| AI | Claude API: Haiku 5.5 (parsing), Sonnet 5.5 (coaching), Opus 5.5 (weekly report, peptide evidence) |
| Payments | RevenueCat over App Store / Play billing |
| Analytics / errors | PostHog, Sentry (no health data in events) |

## Non-functional requirements
- Offline-first logging; sync with conflict resolution
- AI cost ≤ ~$0.70 per active user/month
- Health data minimized, encrypted, region-aware; peptide logs on-device by default
- Every recommendation stored with sources, model and safety-check result

## ADR template
```
ADR-NNN: Title
Context:
Options considered:
Decision:
Consequences (cost, privacy, lock-in):
```
