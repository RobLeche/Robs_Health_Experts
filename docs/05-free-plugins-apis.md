# 05 — Free plugins, MCP servers and APIs

**Source:** the Vibe Coding API Directory at https://mcp-api.netlify.app/#apis, read in December 2026 from the site's own data files: `/data/apis.json` (4,142 APIs), `/data/mcp.json` (5,583 MCP servers and connectors), and `/data/skills.json` (skills and plugins). Everything below is listed in that directory unless it's marked *(outside directory)*.

**What "free" means here:** the API is free or has a free tier, or the MCP server is open source and free to run. Many still need your own developer account or key, and some wrap a paid device subscription (WHOOP, Oura). Before shipping, check each one's terms of service for **commercial use** and **health-data redistribution**.

Legend: 🔑 = free key required · 🆓 = no key · ⚠️ = unofficial or reverse-engineered (ToS risk) · ☁️ = cloud/remote · 💻 = local

---

## 1. Peptides

| Name | Type | What it gives us | Access | Link |
|---|---|---|---|---|
| **Peptide Library** | API | Peptide research profiles, cited studies, **regulatory status**, plus a vendor directory and current prices | 🔑 free key | https://peptidelibrary.app/developers |
| **Verified Supplement Data** | API | Supplement dosing, form comparisons, **drug–nutrient interactions with PubMed citations** | 🆓 | https://verifiedsupplementdata.com |
| **openFDA** | API (top pick) | Drug labels, recalls, adverse-event reports, warning letters | 🆓 (key raises limits) | https://open.fda.gov/apis/ |
| **DailyMed** | API | FDA drug labeling and package inserts (FDA-approved peptides such as semaglutide and tirzepatide) | 🆓 | https://dailymed.nlm.nih.gov/dailymed/app-support-web-services.cfm |
| **RxNorm** | API | Normalized drug names and codes, so we can map what a user typed to a real drug | 🆓 | https://lhncbc.nlm.nih.gov/RxNav/APIs/RxNormAPIs.html |
| **ClinicalTrials.gov API** | API (top pick) | Active and completed trials by compound | 🆓 | https://clinicaltrials.gov/data-api/api |
| **NCBI E-utilities (PubMed)** | API | Literature search for the evidence library | 🆓 | https://www.ncbi.nlm.nih.gov/books/NBK25501/ |
| **FDA Import Alert Screening** | API | Screen vendor and firm names against FDA import alert lists | 🔑 free tier | https://aerviklabs.com/apis/fda-import-alerts/ |
| **PubMed** (Claude connector) | Connector ☁️ | PubMed search inside Claude | Free connector | https://claude.com/marketplace/connectors/pubmed |
| **Clinical Trials** (Claude connector / plugin) | Connector ☁️ | ClinicalTrials.gov inside Claude | Free connector | https://claude.com/marketplace/connectors/clinical-trials |
| `nickjlamb/pubcrawl` | MCP ☁️ | PubMed, Europe PMC, FDA/DailyMed and UK labels, ClinicalTrials.gov; every result cited | Open source | https://github.com/nickjlamb/pubcrawl |
| `genomoncology/biomcp` | MCP ☁️ | PubMed + ClinicalTrials.gov + MyVariant | Open source | https://github.com/genomoncology/biomcp |
| `thehealthai/clarity-mcp` | MCP ☁️ | Condition-aware safety checks for ingredients and supplements, cited verdicts, FDA recall lookup | Open source | https://github.com/thehealthai/clarity-mcp |
| `forever-healthy/evipedia-mcp` | MCP ☁️ | Evidence-based reviews of longevity interventions, with PMIDs | Open source | https://github.com/forever-healthy/evipedia-mcp |
| `JamesANZ/medical-mcp` | MCP | Drug databases, interactions, clinical guidelines | Open source | https://github.com/JamesANZ/medical-mcp |

> ⚠️ **Don't integrate the vendor directory or price feed from Peptide Library.** Pointing users to sellers of unapproved "research" peptides creates serious regulatory and App Store risk (see [07-risks.md](07-risks.md)). Use only the research and regulatory-status fields.

## 2. Gym workout regimens and workout logger

| Name | Type | What it gives us | Access | Link |
|---|---|---|---|---|
| `persistmcp/aim` | MCP ☁️ | **Workout memory**: logs sets, weights, estimated 1RM, per-muscle volume, and recovery; plans the next session from history | Open source | https://github.com/persistmcp/aim |
| `csjoblom/musclesworked-mcp` | MCP ☁️ | Exercise-to-muscle mapping, gap analysis, alternative exercises ranked by muscle overlap | Open source | https://github.com/csjoblom/musclesworked-mcp |
| `khaoss85/arvo-mcp` | MCP ☁️ | AI workout coach data: history, PRs, body progress (useful as a reference design) | Open source | https://github.com/khaoss85/arvo-mcp |
| `Trainzilla/tzilla-mcp` | MCP ☁️ | Trainer tooling: clients, workout and diet plans, check-ins (useful for the B2B phase) | Open source | https://github.com/Trainzilla/tzilla-mcp |
| `happyc0der/garmin-connect-api` | MCP ☁️ ⚠️ | Read and write Garmin: per-set strength detail, push strength workouts to the watch | Open source, unofficial | https://github.com/happyc0der/garmin-connect-api |
| `slaat/garmin-connect-workouts-mcp` | MCP 💻 ⚠️ | Build structured Garmin workouts from natural language | Open source | https://github.com/slaat/garmin-connect-workouts-mcp |
| `JamsusMaximus/trainingpeaks-mcp` | MCP 💻 | CTL/ATL/TSB training load (useful for hybrid athletes) | Open source | https://github.com/JamsusMaximus/trainingpeaks-mcp |
| `XWeaponX7/rundida-mcp` | MCP ☁️ | HR zones (Karvonen), pace and race calculators | Open source | https://github.com/XWeaponX7/rundida-mcp |
| **Strava** (API + Claude connector) | API / Connector | Activities (cardio) | Free tier (OAuth) | https://strava.github.io/api/ · https://claude.com/marketplace/connectors/strava |
| **Google Fitness API** | API (Google) | Google Fit activity data. *Google has been moving developers to Health Connect and the Google Health API, so check Fit's deprecation status before building on it.* | Free, Google sign-in | https://developers.google.com/fit/rest/v1/get-started |

*(outside directory, worth evaluating)* open exercise databases such as **wger** (open-source workout manager with a REST API) and **free-exercise-db** (public-domain exercise JSON) can seed the exercise library at no cost. Check their licenses.

## 3. Calorie and food tracker

| Name | Type | What it gives us | Access | Link |
|---|---|---|---|---|
| **USDA FoodData Central** | API (top pick) | Official US nutrient data; our "source of truth" for whole foods | 🔑 free | https://fdc.nal.usda.gov/api-guide |
| **Open Food Facts** | API (top pick) | **Barcode** lookup: ingredients, nutrition, allergens (open data, ODbL) | 🆓 | https://openfoodfacts.github.io/openfoodfacts-server/api/ |
| **DietlyAPI** | API | 4.2M+ foods, normalized and confidence-ranked; barcode lookup | Free tier | https://www.getdietly.com/api |
| **Noms** | API | 3.7M foods, 298K brands, 230 countries, barcodes and images | Free tier | https://noms.sh/docs |
| **Food Info** | API | Six national food-composition datasets | Free tier | https://food-info.org/developer |
| **CalorieNinjas** | API | Natural language to nutrition ("2 eggs and toast") | Free tier | https://calorieninjas.com/api |
| **Nutritionix** | API | Large verified database, natural-language parsing | Free tier (limited) | https://developer.nutritionix.com/ |
| **Edamam Nutrition Analysis** | API | Recipe and ingredient nutrition analysis | Free tier | https://developer.edamam.com/edamam-docs-nutrition-api |
| **Spoonacular** | API (top pick) | Recipes, meal plans, substitutes | Free daily points | https://spoonacular.com/food-api/docs |
| **Your Move (ymove) Nutrition API** | API | Food search, meal-plan generation, packaged foods from 180+ countries | Free tier | https://ymove.app/nutrition-api |
| **FiberUp** | API | Soluble and insoluble fiber for ~200 foods | 🆓 | https://fiberup.app/data/ |
| **TheMealDB** | API | High-protein recipe ideas | 🆓 test key | https://www.themealdb.com/api.php |
| **Daily Food Recalls** | API | FDA and USDA food recalls (safety alerts) | 🆓 | https://dailyfoodrecalls.com/api/ |
| `ericblair1903/nutrients-mcp` | MCP ☁️ | **Food photo or text to calories, macros, vitamins, allergens** | Open source | https://github.com/ericblair1903/nutrients-mcp |
| `davidmosiah/wellness-nourish` | MCP 💻 | Food search, barcode, meal estimation, intake logs, hydration | Open source | https://github.com/davidmosiah/wellness-nourish |
| `deadletterq/mcp-opennutrition` | MCP 💻 | Local OpenNutrition database search, barcodes | Open source | https://github.com/deadletterq/mcp-opennutrition |
| `NasserAlbusaidi/macrofactor-mcp` | MCP 💻 ⚠️ | MacroFactor nutrition + Garmin training correlations (reference design) | Open source | https://github.com/NasserAlbusaidi/macrofactor-mcp |
| `davidmosiah/wellness-cgm-mcp` | MCP ☁️ | Dexcom / FreeStyle Libre glucose data (premium "metabolic" feature) | Open source | https://github.com/davidmosiah/wellness-cgm-mcp |
| **Alma** (Claude connector) | Connector | Nutrition data inside Claude | Connector | https://claude.com/marketplace/connectors/alma |

**Recommended stack:** USDA FoodData Central (whole foods) + Open Food Facts (barcodes), with Claude vision or `nutrients-mcp` for photo and text estimation. Map every estimate back to a USDA or Open Food Facts record so users can correct it.

## 4. Recovery tracker (sauna-first)

| Name | Type | What it gives us | Access | Link |
|---|---|---|---|---|
| **FindSaunaPlunge** (API + MCP) | API / MCP ☁️ | **US sauna, cold plunge, and contrast-therapy venues** with dated, source-quoted temperatures and prices; city stats | 🆓 | https://findsaunaplunge.com/api/ · https://github.com/findsaunaplunge/mcp |
| `davidmosiah/whoop-mcp` | MCP ☁️ | WHOOP recovery, HRV, sleep, strain (tokens stored locally) | Open source; user's WHOOP account | https://github.com/davidmosiah/whoop-mcp |
| `rajdeepmondaldotcom/whoop-mcp-server` | MCP 💻 | WHOOP trends, lag-aware correlations, training load | Open source | https://github.com/rajdeepmondaldotcom/whoop-mcp-server |
| `Rajskij/oura-mcp` / `proscar87/oura-mcp` / `tomekkorbak/oura-mcp-server` | MCP | Oura sleep, readiness, HRV, temperature | Open source | https://github.com/Rajskij/oura-mcp |
| `partymola/google-health-mcp` / `davidmosiah/google-health-mcp` | MCP ☁️ | Google Health API (Fitbit, Pixel Watch): HR, HRV, sleep, SpO2 | Open source | https://github.com/partymola/google-health-mcp |
| `partymola/fitbit-mcp` | MCP ☁️ | Fitbit Web API with local cache and trends | Open source | https://github.com/partymola/fitbit-mcp |
| `partymola/withings-mcp` | MCP ☁️ | Withings body composition, sleep, ECG | Open source | https://github.com/partymola/withings-mcp |
| `the-momentum/apple-health-mcp-server` / `littlenew117/mibly-apple-health-mcp` / `PhilipAD/health-export-mcp` | MCP 💻 | Apple Health export: HR, HRV, sleep, workouts | Open source | https://github.com/the-momentum/apple-health-mcp-server |
| `googlarz/suunto-mcp` | MCP ☁️ | Suunto workouts, sleep, recovery/HRV | Open source | https://github.com/googlarz/suunto-mcp |
| `anup-shesh/garmin-local-mcp` / `Zsadigzade/trainbud` | MCP 💻 ⚠️ | Garmin HRV, sleep, VO2max, body battery vs 28-day baselines | Open source | https://github.com/anup-shesh/garmin-local-mcp |
| `rajanshxrma/cadence` | MCP 💻 | WHOOP + Apple Health baselines in local SQLite | Open source | https://github.com/rajanshxrma/cadence |
| `turnnoblindeye/wellness-project-mcp` | MCP ☁️ | Apple Health, Fitbit, Oura, Health Connect in one place, with chart widgets | Open source | https://github.com/turnnoblindeye/wellness-project-mcp |
| `fulcradynamics/fulcra-context-mcp` | MCP ☁️ | Sleep stages, HR, HRV, glucose, workouts, plus calendar and location context | Open source (Fulcra account) | https://github.com/fulcradynamics/fulcra-context-mcp |
| **Fitbit Web API** | API | HR, sleep, HRV | Free (OAuth) | https://dev.fitbit.com/ |
| **Google Health API** | API (Google) | Health and fitness metrics | Free tier | https://developers.google.com/health |
| **Longevity World Cup** | API | Biological-age calculators and rankings (gamification idea) | 🆓 | https://longevityworldcup.com/swagger/index.html |
| **THC Open Mindfulness Resources** / **Insight Timer** (connector) | API / Connector | Breathwork and meditation for post-sauna cooldown | Free | https://api.theholisticcare.com/docs · https://claude.com/marketplace/connectors/insight-timer |
| `thelongevityvault/decoder-3am-mcp` | MCP ☁️ | Classifies likely causes of 3am wake-ups (sleep coaching) | Open source | https://github.com/thelongevityvault/decoder-3am-mcp |

> **Gap:** the directory has **no dedicated sauna-physiology API**. Sauna session logic (temperature × duration → heat dose, safety limits, HRV response) is something **we have to build**, using cited research (see [07-risks.md](07-risks.md)). That makes it our IP.

## 5. Skills and plugins (for building the agents themselves)

| Name | Type | Use | Install |
|---|---|---|---|
| **over-50s-health** | Claude Code plugin | Evidence-based health, fitness, nutrition, and longevity guidance for adults 50+ (prompt patterns to borrow) | `/plugin marketplace add jeremylongshore/claude-code-plugins-plus-skills` then `/plugin install over-50s-health@claude-code-plugins-plus` |
| **huifer/WellAlly-health** | Skill | Health assistant: symptom tracking, wellness guidance | `npx skills add huifer/WellAlly-health` |
| **pubmed** | Plugin | PubMed search for the evidence agent | Claude directory |
| **clinical-trials** | Plugin | ClinicalTrials.gov access | Claude directory |
| **Cooklang skills** | Skill + MCP | Plain-text recipes and meal plans | See project README |
| `MarceauSolutions/fitness-influencer-mcp` | MCP | Content automation for fitness creators (marketing) | Open source |

## 6. Shortlist: what to wire up first (MVP)

| Agent | Must-have integrations |
|---|---|
| Training Coach + Logger | `persistmcp/aim` (pattern) or our own DB, `musclesworked-mcp`, open exercise DB |
| Nutrition Agent | USDA FoodData Central, Open Food Facts, Claude vision / `nutrients-mcp` |
| Recovery / Sauna Agent | Apple Health + Google Health (Health Connect), WHOOP, Oura, FindSaunaPlunge |
| Peptide Evidence Agent | Peptide Library (research and regulatory fields only), PubMed/`pubcrawl`, openFDA, DailyMed, RxNorm, ClinicalTrials.gov |
| Safety / Compliance Agent | openFDA recalls, Daily Food Recalls, `clarity-mcp`, Verified Supplement Data (interactions) |

Use official vendor APIs (WHOOP, Oura, Fitbit/Google, Withings, Strava) in production. Treat the ⚠️ unofficial Garmin and MacroFactor wrappers as reference designs only. For Garmin, apply to the official Garmin Connect Developer Program.
