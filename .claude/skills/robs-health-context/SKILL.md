---
name: robs-health-context
description: Background on the Robs Health Experts product, customers, numbers and non-negotiable rules. Preloaded into every team agent; use whenever work touches this project.
user-invocable: false
---

# Robs Health Experts: project context

## The product
An AI fitness expert, built as a team of in-product agents, that covers five jobs in one timeline:
1. **Peptides**: evidence education plus logging of what a licensed prescriber ordered
2. **Workout regimens**: programming and periodization
3. **Workout logger**: sets, reps, load, PRs
4. **Calorie and food tracker**: text, photo and barcode logging; macros
5. **Recovery tracker**, sauna first: heat sessions, cold plunge, sleep, HRV

The moat is **integration**: reasoning across training, food, heat exposure, recovery data and prescribed protocols. Each feature alone is easy to copy.

## Customers
- **Beachhead, "The Optimizer"**: 28–50, lifts 3–5x/week, uses a sauna, wears WHOOP/Oura/Garmin/Apple Watch, curious about peptides, pays $10–25/month.
- **Secondary**: GLP-1 lifters (keep muscle while losing fat), sauna converts, gym regulars (free tier), and later B2B2C (coaches, sauna studios, clinics).
- **Not targeted at launch**: under 18, pregnant users, people with eating-disorder history (restricted modes), tested athletes seeking peptides (WADA).

## Key numbers (estimates, December 2026)
- Fitness apps ~$12–13B (2025), ~13–15% CAGR. Sauna ~$0.95B, ~6.5% CAGR. US peptide clinics ~$632M.
- Pricing plan: Free tier; Pro $12.99/mo or $79.99/yr with a 7-day trial; Coach/Clinic $29–99/seat later.
- AI cost ~$0.30–0.70 per active user/month with Haiku/Sonnet/Opus routing. ~80% contribution margin. Break-even ~100–150 paying users.
- Benchmarks: H&F median trial-to-paid 39.9% (RevenueCat 2025); annual plans 61% of H&F revenue (Adapty).

## Non-negotiable rules (apply to every agent and every output)
1. **Peptides:** never recommend, dose, cycle, source or link a vendor for any peptide. No reconstitution or dose calculators. Educate with citations; log only what a prescriber ordered.
2. **Safety first:** sauna, nutrition and peptide guidance passes safety screening. Flagged users (cardiac, pregnancy, under 18, eating-disorder history) get restricted modes. Red-flag symptoms mean "stop and seek medical care".
3. **Evidence:** every health claim cites a source and states evidence quality. Observational evidence is "associated with", never "causes" or "prevents".
4. **Privacy:** collect the minimum. No ad SDKs or pixels on health data. Separate consent to collect and to share (Washington MHMDA). FTC Health Breach Notification Rule applies.
5. **No diagnosis or treatment claims.** Medical and legal agents draft and review; licensed humans sign off before launch.

## Research docs (read before answering strategic questions)
- `docs/README.md`: index, executive summary, in-product agent roster
- `docs/01-market.md`, `docs/02-target-customers.md`, `docs/03-competitors.md`
- `docs/04-startup-and-operating-costs.md`, `docs/05-free-plugins-apis.md`
- `docs/06-marketing.md`, `docs/07-risks.md`, `docs/expert-roster.md`

## In-product agents (what we are building for end users)
Head Coach/Orchestrator, Training Programmer, Workout Logger, Nutrition Tracker, Recovery and Sauna Coach, Peptide Evidence Librarian, Safety and Compliance Guard.
