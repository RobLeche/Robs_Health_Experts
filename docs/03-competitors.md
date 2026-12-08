# 03 — Competitors

Prices are US prices as reported in late 2026. Many come from competitor-run comparison blogs, and they conflict in places, so check the App Store or checkout page before quoting them publicly.

## Landscape by job

### Workout logging and programming

| Product | Model | Price (approx.) | Strength | Weakness we can exploit |
|---|---|---|---|---|
| **Hevy** | Freemium logger + social; Hevy Trainer (AI programming); Hevy Coach (B2B) | ~$2.99/mo, $23.99/yr, $74.99 lifetime (sources conflict) | Fast logging, social feed, strong growth | No nutrition or recovery context |
| **Strong** | Minimalist logger | $4.99/mo, $29.99/yr, $99.99 lifetime; free tier limited to 3 templates | Simple; best Apple Watch experience | Little intelligence |
| **Fitbod** | Algorithmic workout generator | $12.99–15.99/mo, ~$79.99/yr | Muscle-recovery model, strong brand | Doesn't use sleep, sauna, or nutrition inputs |
| **JEFIT** | Logger + exercise database | Freemium | Large exercise library | Dated UX |
| **Juggernaut AI** | AI powerlifting programming | ~$35/mo | Deep periodization | Narrow audience |
| **Future** | Human coach via app | ~$199/mo | Real accountability | Price; doesn't scale |
| **SensAI, Arvo, Freeletics, Boostcamp** | AI / program apps | $6–15/mo | Various | Fragmented |

### Calorie and food tracking

| Product | Price (approx.) | Notes |
|---|---|---|
| **MyFitnessPal** | Premium ~$79.99/yr (tier names vary) | Largest food database, but crowd-sourced entries are noisy |
| **Cronometer** | Gold ~$49.99–59.99/yr | Micronutrient accuracy; popular with the longevity crowd |
| **Lose It!** | ~$39.99/yr (one source says $79.99 in 2026) | Simple weight-loss focus |
| **MacroFactor** | ~$11.99/mo, $71.99/yr | Adaptive TDEE algorithm; loved by lifters |
| **Cal AI** | ~$19.99/mo (reported) | Photo-first AI logging; viral growth |

### Recovery and sauna

| Product | Notes |
|---|---|
| **WHOOP / Oura / Garmin / Apple Watch** | Own recovery data (HRV, sleep, strain). None of the sources reviewed describe a deep native sauna feature. They're **data sources to integrate**, not head-on competitors. |
| **Sauna Score: HRV & Sleep** | Recommends sessions from HRV, sleep, and resting HR; works with Apple Watch, Garmin, Oura, WHOOP |
| **SaunaTracker Pro** | 0–100 session score from five signals including HRV adaptation |
| **Sauna Tracker: Sauna Log** | Apple Health sync; "benefit zones" |
| **Sauna.app, SUNA, Sauner, Steam, Saavu, Ultra Cold Plunge & Sauna** | Indie loggers; typically ~$4.99/mo or $39.99/yr; mostly iOS-only |

**Takeaway:** sauna tracking is crowded with small, single-feature indie apps. None of them connect heat exposure to training load and nutrition.

### Peptides

A flood of indie apps launched in 2025–2026: **PeptideFox, Peptide Tracker (Shred Apps), PepTrack, PepCore, Dosed, PepSync, PepFlow / Peptide Calculator PRO, Peplo, PeptideCalc.io, PeptidesAI, PepAI, PeptideBro, Peptly**.

- Common features: a reconstitution calculator, dose log, injection-site rotation, reminders, and PDF/CSV export
- Pricing: free, ~$29.99–39.99/yr, or $30–80 lifetime
- Positioning is split. Some say "research / education only." Others say "for use under a licensed provider." Privacy ("no account, on-device") is a common selling point.
- **None integrate training, food, and recovery. Few have a cited evidence layer.**

### Integrated / AI coaching

| Product | Notes |
|---|---|
| **Fulcra, Function Health (Claude connector), HealthEx** | Aggregate biomarker and record data; not a training or nutrition coach |
| **WHOOP Coach / Oura Advisor** | AI chat over the device's own data only |
| **General-purpose chatbots** | Free and capable, but no logging, no persistent data, and no guardrails. This is the real "do nothing" competitor. |

## Competitive positioning map

```
                 Deep intelligence / coaching
                           ▲
     Juggernaut AI  Fitbod │  ◆ Robs Health Experts (target)
        MacroFactor        │     (training + food + sauna + peptides)
                           │
 Single job ◄──────────────┼──────────────► Integrated
                           │
   Strong  Sauna apps      │   WHOOP / Oura (data, light coaching)
   Peptide calculators     │   MyFitnessPal (big, generic)
                           ▼
                     Simple logging
```

## How we win

1. **Integration is the product.** One timeline joins lift → food → sauna → sleep and HRV → peptide log. Agents reason across all of it.
2. **Evidence-first peptide layer.** Cited research summaries, regulatory status (FDA / 503A / WADA), and an explicit "talk to your clinician" boundary. This builds trust where competitors are gray-market adjacent.
3. **Fast logging.** Match Hevy and Strong on taps per set, and add voice, chat, and photo logging.
4. **Import, don't replace.** Read data from Apple Health, Google Health, Garmin, WHOOP, Oura, and Strava so switching costs nothing (see [05-free-plugins-apis.md](05-free-plugins-apis.md)).
5. **Price in the gap:** $9.99–14.99/month, between loggers ($3–5) and human coaching ($199).

## Sources

- Hevy / Strong / Fitbod pricing: https://www.sensai.fit/blog/fitness-app-pricing-free-tier-comparison, https://www.sensai.fit/blog/strong-app-review-2026, https://apps.apple.com/us/app/fitbod-gym-fitness-planner/id1041517543
- Boostcamp comparison: https://www.boostcamp.app/best/workout-apps
- AI fitness apps 2026 overview: https://fast.io/resources/best-ai-fitness-apps-2026/
- Calorie tracker pricing (competitor-run, verify): https://nutrola.app/en/blog/calorie-tracker-pricing-guide-free-vs-premium-comparison-2026, https://nutriscan.app/research/calorie-app-prices, https://fitia.app/en/learn/article/best-food-tracking-app-us-2026-comparison/
- Sauna apps: https://apps.apple.com/app/id6775070983 (Sauna Score), https://apps.apple.com/app/id6756170158 (SaunaTracker Pro), https://apps.apple.com/us/app/sauna-tracker-session-log/id6739606616
- Peptide apps: https://apps.apple.com/app/id6758572242 (PeptideFox), https://apps.apple.com/app/id6755494668 (Peptide Tracker), https://apps.apple.com/us/app/-/id6753125648 (Dosed), https://apps.apple.com/app/id6762025755 (PepSync)
