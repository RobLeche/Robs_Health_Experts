---
name: mobile-development
description: 'Build and ship iOS and Android features: HealthKit and Health Connect access, offline logging, feature flags and App Store-ready releases. Use for mobile app implementation work.'
---

# Mobile development

## Must-haves
- **Health data:** HealthKit (iOS) and Health Connect (Android); request only needed types, explain why at request time.
- **Offline-first:** local DB for logs; background sync; idempotent writes.
- **Speed:** set logging in ≤ 2 taps for a repeat set; previous values pre-filled.
- **Feature flags:** peptide module and other sensitive features can ship disabled.
- **Subscriptions:** RevenueCat; restore purchases; handle grace periods.

## Release checklist
- [ ] Privacy nutrition labels / data safety form match actual data flows
- [ ] App Review notes explain health features, sources and guardrails (guidelines 1.4.1, 1.4.2)
- [ ] In-app citations link to medical sources
- [ ] No third-party ad SDKs
- [ ] Crash-free and performance budgets met; QA sign-off from `qa-safety-tester`
- [ ] Apple Small Business Program enrolled (15% fee)
