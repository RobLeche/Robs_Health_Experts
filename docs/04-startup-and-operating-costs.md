# 04 — Startup and operating costs

These are planning estimates, not quotes. Model prices come from Anthropic's published API rates as of November 2026. Most other figures are typical published list prices or rough ranges; confirm each one before you commit spend.

## Startup costs (one-time, before launch)

| Item | Lean (founder + AI agents build it) | Moderate (contract dev and design) |
|---|---|---|
| Business formation (LLC, registered agent) | $100–500 | $500–1,500 |
| Apple Developer Program | $99/yr | $99/yr |
| Google Play developer account | $25 one-time | $25 |
| Domain + email | $20–100 | $100 |
| Legal: privacy policy, terms, medical/peptide disclaimers, health-data compliance review (see [07-risks.md](07-risks.md)) | $2,000–5,000 | $8,000–20,000 |
| Trademark filing (USPTO, per class; we'd need 1–2 classes) | ~$350–700 + optional attorney | $1,500–3,000 |
| Brand + UI design | $0–2,000 (templates, Canva, AI) | $5,000–25,000 |
| App development (iOS/Android/web MVP) | $0 cash (sweat equity) | $40,000–120,000 |
| Exercise content: video/GIF library, form cues | $0–1,500 (licensed or open datasets) | $5,000–15,000 |
| Medical/clinical advisor (review of peptide and sauna content) | $1,000–3,000 (honorarium) | $5,000–15,000 |
| Insurance: tech E&O + general liability, first year | $1,500–4,000 | $3,000–8,000 |
| Pre-launch marketing (waitlist, creator seeding, small ad tests) | $1,000–5,000 | $10,000–30,000 |
| **Total** | **~$6K–22K** | **~$80K–260K** |

## Monthly operating costs

### Fixed or near-fixed

| Item | Free tier | When we outgrow it |
|---|---|---|
| Backend + auth + database (e.g., Supabase) | Free | ~$25/mo Pro, then usage-based |
| Web hosting / serverless (Netlify, Vercel, Cloudflare) | Free | ~$20/mo |
| Subscriptions / paywall (RevenueCat) | Free up to a revenue threshold | ~1% of tracked revenue above it (check current terms) |
| Product analytics (e.g., PostHog) | Free tier | Usage-based |
| Error monitoring (e.g., Sentry) | Free tier | ~$26/mo |
| Email / CRM (e.g., Brevo) | Free tier | ~$25/mo |
| Food data (USDA FoodData Central, Open Food Facts) | Free | Free; commercial databases are optional |
| Customer support tooling | Email/Discord | ~$50–100/mo |
| Insurance, legal retainer, bookkeeping | — | ~$300–800/mo combined |

**Fixed floor at launch: about $0–150/month in infrastructure, plus about $300–800/month in business overhead.**

### Variable: AI model cost per active user

Assumptions: 60 agent turns per active user per month (about 2 a day). Each turn has about 8K input tokens (about 6K of that cached system prompt and tool context) and about 700 output tokens. A thinking allowance is included loosely.

| Model (Anthropic API) | Price per 1M tokens (input / output) | Est. cost per turn | Est. per user/month |
|---|---|---|---|
| Claude Haiku 5.5 | $0.10 / $0.50 | ~$0.001 | **~$0.07–0.15** |
| Claude Sonnet 5.5 | $2 / $10 (cache reads $0.10) | ~$0.012 | **~$0.70–1.20** |
| Claude Opus 5.5 | $4 / $20 (cache reads $0.20) | ~$0.023 | **~$1.40–2.50** |

**Recommended routing for the agent team** (see the README):

- Haiku for high-volume parsing: meal text to macros, voice to set logs, data normalization (~70% of turns)
- Sonnet for daily coaching and plan adjustments (~25%)
- Opus for the weekly cross-domain report and the peptide evidence summaries, which need the most careful reasoning (~5%)

**Blended estimate: about $0.30–0.70 per active user per month.** Prompt caching and the Message Batches API (50% off, for non-urgent weekly reports) bring this down further.

### Unit economics (illustrative)

| Line | Monthly, per paying user |
|---|---|
| Price | $12.99 |
| App store fee (15% under the small-business program; 30% above $1M/yr) | –$1.95 |
| AI model cost | –$0.30 to –$0.70 |
| Infrastructure + data share | –$0.10 to –$0.30 |
| **Contribution margin** | **~$10.0–10.6 (77–82%)** |

With annual plans (61% of Health & Fitness revenue per Adapty) and a ~40% trial-to-paid median (RevenueCat), payback depends mostly on **customer acquisition cost**. None of the sources reviewed published a category CAC benchmark. Plan for **organic and community-led acquisition** first (see [06-marketing.md](06-marketing.md)), and cap paid CAC at less than 3 months of contribution margin (about $30) until retention data exists.

### Break-even sketch (lean path)

- Overhead: about $1,000/month (infrastructure, tools, insurance, legal retainer, small ad budget)
- Contribution: about $10 per paying user
- **Break-even: about 100–150 paying subscribers.** At a 40% trial-to-paid rate, that's about 300–400 trial starts.

## Cost-control notes for the agent team

- Cache the static system prompt, tool definitions, and the user profile block. Put volatile data (today's logs) last.
- Use structured outputs for logging agents so a malformed response never needs a retry.
- Send non-urgent work, such as weekly summaries and evidence-library refreshes, through the Batch API.
- Free data APIs (USDA, Open Food Facts, PubMed, openFDA) replace paid nutrition and literature databases at MVP scale.

## Sources

- Anthropic model pricing: claude-api skill reference (cached November 2026); confirm at https://www.anthropic.com/pricing
- RevenueCat, State of Subscription Apps 2025: https://www.revenuecat.com/state-of-subscription-apps-2025/
- Adapty, Health & Fitness benchmarks: https://adapty.io/blog/health-fitness-app-subscription-benchmarks/
- Free-tier limits for each API are listed in [05-free-plugins-apis.md](05-free-plugins-apis.md)
