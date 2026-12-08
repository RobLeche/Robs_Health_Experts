# Robs Health Experts: research docs

Background research for a team of expert AI agents that will build an AI fitness expert covering:

1. **Peptides**: education and protocol logging
2. **Gym workout regimens**: programming
3. **Gym workout logger**
4. **Calorie and food tracker**
5. **Recovery tracker**, built around the **sauna**

Research date: December 2026. Each topic file lists its sources at the bottom.

## Index

| # | Topic | File | One-line takeaway |
|---|---|---|---|
| 1 | Market | [01-market.md](01-market.md) | Fitness apps are ~$12–13B and growing ~13–15% a year. Sauna (~$1B, ~6.5%) and wellness peptides are rising fast. No product integrates all five jobs. |
| 2 | Target customers | [02-target-customers.md](02-target-customers.md) | Start with "The Optimizer": lifters with a sauna habit and a wearable, curious about peptides, willing to pay $10–25/month. |
| 3 | Competitors | [03-competitors.md](03-competitors.md) | Hevy and Strong (logging), Fitbod (programming), MacroFactor, MyFitnessPal and Cal AI (food), WHOOP and Oura plus indie sauna apps (recovery), and a crowded field of indie peptide calculators. All single-job. |
| 4 | Startup and operating costs | [04-startup-and-operating-costs.md](04-startup-and-operating-costs.md) | Lean launch ~$6K–22K. AI cost ~$0.30–0.70 per active user per month with model routing. ~80% contribution margin at $12.99. Break-even ~100–150 paying users. |
| 5 | Free plugins, MCP servers and APIs | [05-free-plugins-apis.md](05-free-plugins-apis.md) | 60+ free or open options from mcp-api.netlify.app, including Peptide Library, FindSaunaPlunge, USDA, Open Food Facts, openFDA, PubMed, WHOOP/Oura/Apple Health MCPs, and workout-memory MCPs. |
| 6 | Marketing | [06-marketing.md](06-marketing.md) | Community-led and SEO-led ("evidence, not hype"), free calculators, micro-creators, sauna-studio partnerships. Paid ads only after retention is proven. |
| 7 | Biggest risks | [07-risks.md](07-risks.md) | Peptide regulation and App Store medical rules are the top risks. Then AI-advice harm, health-data privacy law, and retention. |
| — | Expert roster | [expert-roster.md](expert-roster.md) | 40 advisory expert agents with one-line job descriptions, 40 shared skills mapped to the agents that use them, and owners for each in-product agent. |
| — | Agent team | [../CLAUDE.md](../CLAUDE.md) | How to use the 42 subagents in `.claude/agents/` (40 experts + orchestrator + meta-agent) and 45 skills in `.claude/skills/`. |
| — | How to talk to your experts | [how-to-talk-to-your-experts.md](how-to-talk-to-your-experts.md) | Example prompts: ask one expert, get one combined answer from several through the orchestrator, or ask the whole team. |
| — | Agent brains | [agent-brains.md](agent-brains.md) | Which model each agent runs on and why, plus each agent's name, voice and working style. Each agent also reads its own `knowledge/<agent-name>/` folder before answering. |

## Executive summary

- **Opportunity:** users currently stitch together 4–5 apps. An agent team that reasons across training, nutrition, heat exposure, recovery data, and clinician-prescribed protocols in one timeline is differentiated and defensible.
- **Wedge:** a free workout logger and sauna log bring users in. Pro ($12.99/month or $79.99/year) unlocks the cross-domain AI coach.
- **Biggest constraint:** peptides. Treat them strictly as **evidence education and logging of what a prescriber ordered**. No dosing, sourcing, vendor links, or dose calculators at launch. BPC-157 is still not FDA-approved and has no lawful compounding pathway as of late 2026.
- **Economics:** a high-margin subscription if acquisition is organic. AI costs are small when Haiku handles volume and Sonnet and Opus handle reasoning.

## Notes for the agent team (build context)

Proposed agent roster, derived from this research:

| Agent | Responsibilities | Suggested model tier | Key integrations (see file 05) |
|---|---|---|---|
| **Orchestrator / Head Coach** | Routes requests, holds the user profile and goals, writes the weekly cross-domain report | Opus (weekly report), Sonnet (routing) | All agents |
| **Training Programmer** | Builds and adjusts programs (periodization, progressive overload) using recovery inputs | Sonnet | `musclesworked-mcp`, exercise DB, logger data |
| **Workout Logger** | Fast set/rep/load capture from taps, voice, or chat; PRs; estimated 1RM | Haiku | Own DB (`persistmcp/aim` as pattern) |
| **Nutrition Tracker** | Meal logging from text, photo, or barcode; macro targets; protein for lifters and GLP-1 users | Haiku (parsing), Sonnet (coaching) | USDA FDC, Open Food Facts, Claude vision / `nutrients-mcp` |
| **Recovery and Sauna Coach** | Heat-dose scoring, session protocols tied to training days, HRV and sleep trends, contrast therapy | Sonnet | Apple Health, Google Health, WHOOP, Oura MCPs, FindSaunaPlunge |
| **Peptide Evidence Librarian** | Cited summaries, regulatory/WADA status, protocol *log* only, regulatory watch | Opus | Peptide Library (research fields), PubMed/`pubcrawl`, openFDA, DailyMed, RxNorm, ClinicalTrials.gov |
| **Safety and Compliance Guard** | Screens every output: contraindications, dose or vendor mentions, extreme deficits, red-flag symptoms, claim language | Sonnet | openFDA recalls, `clarity-mcp`, Verified Supplement Data |

**Rules every agent must follow:**

1. Never recommend, dose, or source a peptide. Educate, cite, and log what was prescribed.
2. Every health claim cites its source. Show evidence quality (RCT vs observational vs animal).
3. The Safety Guard checks sauna, nutrition, and peptide outputs before they reach the user.
4. Users with flagged conditions (cardiac, pregnancy, under 18, eating-disorder history) get restricted modes.
5. Collect the minimum health data. No ad SDKs. Ask for separate consent before sharing anything.
6. Explain the *why* behind every recommendation, using the user's own data.
