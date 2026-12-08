# 02 — Target customers

The personas below are working hypotheses built from the market signals in [01-market.md](01-market.md) and the competitor pricing in [03-competitors.md](03-competitors.md). Validate them with interviews and a landing-page test before building for all of them.

## Primary persona: "The Optimizer" (beachhead)

| Attribute | Detail |
|---|---|
| Who | Ages 28–50, mostly male at first, lifts 3–5 times a week, owns or uses a sauna (gym, home unit, or contrast-therapy studio), wears a WHOOP, Oura, Garmin, or Apple Watch |
| Income | Middle to upper income; already pays for 2–4 health subscriptions |
| Content diet | Longevity and performance podcasts, YouTube lifting channels, r/Peptides, r/Sauna, r/Fitness, biohacker newsletters |
| Current stack | Hevy or Strong + MacroFactor or MyFitnessPal + WHOOP or Oura + notes app or spreadsheet for sauna and peptides |
| Pain | Five apps and no single view: "Did last night's sauna session or my deficit tank today's lift?" |
| Peptide angle | Curious about peptides or already on a clinician-prescribed protocol (GLP-1, TRT-adjacent clinic programs). Wants trustworthy information and a clean log. |
| Willingness to pay | $10–25/month (between Hevy/Strong at $3–5 and human coaching at $199) |

**Why this persona first:** it's the only group that needs all five features together, so integration is worth paying for. They're reachable through tight, niche communities, and they already pay for health subscriptions.

## Secondary personas

### "The GLP-1 Lifter"
- Adults on prescribed semaglutide or tirzepatide (or a compounded version) who want to **keep muscle while losing fat**
- Needs: protein targets, resistance-training plans, a medication log with side-effect notes, and progress photos and weights
- Very large and fast-growing group. Clinicians actively recommend resistance training and protein to these patients.
- Caveat: keep strict boundaries. Log what the prescriber ordered; never suggest doses.

### "The Sauna Convert"
- New home-sauna owners or contrast-therapy studio members (cold plunge + sauna)
- Needs: session timer and log, safe-protocol education, links to sleep and HRV, a streak or habit loop
- Good top-of-funnel entry point: one free sauna feature, then upsell into training and nutrition

### "The Gym Regular"
- Wants a free or cheap logger with smarter progression
- High volume, low willingness to pay; competes with Hevy and Strong
- Serve with the free tier; don't build the roadmap around them

### B2B2C (phase 2)
- **Personal trainers and coaches.** Hevy Coach and Trainzilla show there's demand for client-management tools.
- **Sauna and recovery studios.** White-label session tracking and member engagement.
- **Peptide and longevity clinics.** Patient-facing companion app with clinician oversight. Highest revenue per seat, highest compliance burden.

## Who we do NOT target (at launch)

- **Minors (under 18).** Peptide and supplement content plus heat exposure is high-risk for this group. Age-gate the app.
- **Pregnant users.** Sauna and peptide guidance is contraindicated or unstudied. Screen during onboarding.
- **People with eating disorders.** Calorie tracking can harm them. Include a screening question and support resources, and offer a "no numbers" mode.
- **Tested athletes looking for peptides.** BPC-157 and many "research" peptides are on the WADA prohibited list (S0, non-approved substances). Flag this clearly for anyone who competes in tested sport.

## Jobs to be done (for agent design)

1. "Tell me what to train today, given how I recovered."
2. "Log my set fast. Don't make me tap 12 times."
3. "Did I eat enough protein? Log this meal from a photo or a sentence."
4. "How long and how hot should my sauna session be today, and is that safe with what I did?"
5. "What does the evidence actually say about peptide X, and is it legal?" (education, not prescription)
6. "Keep a clean log of what my doctor prescribed and how I feel."
7. "Give me a weekly report that connects all of this."
