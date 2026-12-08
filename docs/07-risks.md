# 07 — Biggest risks

Risks are ranked by **likelihood × impact** for this specific product. This is research, not legal advice. Have a health-tech attorney review the peptide and health-data items before launch.

## Risk register

| # | Risk | Likelihood | Impact | Rating |
|---|---|---|---|---|
| 1 | Peptide regulatory and legal exposure | High | Severe | 🔴 Critical |
| 2 | App Store rejection or removal (medical / dosage rules) | High | Severe | 🔴 Critical |
| 3 | User harm from AI advice (peptides, heat exposure, extreme deficits) | Medium | Severe | 🔴 Critical |
| 4 | Health-data privacy law (FTC HBNR, Washington MHMDA, state laws) | Medium | High | 🟠 High |
| 5 | Retention and commoditization in a crowded market | High | High | 🟠 High |
| 6 | Platform and API dependency (wearables, LLM costs, deprecations) | Medium | Medium | 🟡 Medium |
| 7 | Reputation ("bro-science / gray-market peptide app") | Medium | High | 🟠 High |
| 8 | Data accuracy (calorie estimates, logging errors) | Medium | Medium | 🟡 Medium |

---

### 1. Peptide regulatory exposure 🔴

**The situation (late 2026, based on secondary reporting; confirm against FDA primary sources):**

- **BPC-157** and about 11 other peptides were **removed from FDA's 503A "Category 2"** (significant safety concerns) list in **April 2026**.
- In **July 2026**, the Pharmacy Compounding Advisory Committee **voted in favor of adding BPC-157 to the 503A bulks list**. That vote is advisory only.
- BPC-157 is **still not FDA-approved, not on the 503A bulks list, and has no lawful compounding pathway yet**. Rulemaking is still needed, and no pathway is expected before late 2026 at the earliest.
- "Research use only" peptides sold to consumers make up a gray market. FDA sent **warning letters** to sellers of unapproved GLP-1 products in December 2024.
- **WADA** lists BPC-157 and many similar peptides as prohibited (S0), which matters for tested athletes.

**Product rules (non-negotiable):**
- **Education and logging only.** Never recommend a peptide, a dose, a cycle, a source, or a vendor.
- **No reconstitution or dose calculator at launch.** Apple guideline 1.4.2 limits drug dosage calculators to manufacturers, hospitals, universities, and other approved entities. Competitors ship them anyway, but they carry removal risk. Revisit only with a clinic partner.
- Log only what the user says a **licensed prescriber** ordered. Add an "export for your clinician" feature.
- Every peptide page shows **regulatory status**, **evidence quality** (human RCT vs animal or in-vitro), **WADA status**, and a "last reviewed" date.
- **No affiliate or vendor links**, even though the Peptide Library API offers vendor and price data.
- Watch for changes: monitor the Federal Register, FDA's 503A bulks pages, and openFDA warning letters. The Peptide Evidence Agent should run a scheduled check.

### 2. App Store rejection 🔴

- **Guideline 1.4.1** (Physical Harm): developers report rejections for "medical-related data, health-related measurements, diagnoses or treatment advice without appropriate regulatory clearance," and for missing **links to medical sources** inside the app.
- **Guideline 1.4.2**: drug dosage calculators must come from approved entities.

**Mitigations:** cite sources in the app on every health claim; frame features as wellness and education; ship peptide features behind a clear disclaimer flow; prepare a review-notes document explaining the guardrails; submit a peptide-free v1 if needed and add the peptide module in a later update.

### 3. User harm from AI advice 🔴

Failure modes: the agent suggests a peptide or dose; recommends long or hot sauna sessions to someone with a heart condition, low blood pressure, or pregnancy, or after drinking alcohol; pushes aggressive calorie deficits; or misses red-flag symptoms.

**Evidence context:** the sauna benefits are real but mostly **observational**. The Finnish KIHD cohort found frequent sauna use associated with lower cardiovascular and all-cause mortality (Laukkanen et al.). Association isn't causation. Commonly cited cautions include unstable cardiovascular disease, recent heart attack, severe aortic stenosis, low blood pressure, pregnancy, alcohol use, dehydration, and certain medications. Have a clinician advisor confirm this list.

**Mitigations:**
- A **Safety Agent** reviews every recommendation (see the agent notes in the README): onboarding screening (cardiac history, pregnancy, eating-disorder history, age), hard limits on sauna temperature and duration, a minimum-calorie floor, and red-flag symptom escalation ("stop and seek medical care").
- Guardrail evals: a red-team test set of unsafe prompts that runs on every release.
- Medical advisor sign-off on the protocols. Version the safety rules.
- Tech E&O insurance (see [04-startup-and-operating-costs.md](04-startup-and-operating-costs.md)).

### 4. Health-data privacy 🟠

- **FTC Health Breach Notification Rule** (amended April 2024, effective July 29, 2024): explicitly covers health apps. An *unauthorized disclosure* (for example, sharing data with ad platforms) counts as a breach, not just a hack. Prior enforcement: GoodRx and Premom (2023). Civil penalties apply.
- **Washington My Health My Data Act** (RCW 19.373): broad "consumer health data" definition that reaches fitness and wearable data. Requires separate consent to collect and to share, and has a **private right of action**. The first lawsuit was filed in February 2025 (against Amazon).
- Other states have similar consumer-health-data laws (for example, Nevada and Connecticut amendments). GDPR applies if we launch in the EU or UK.
- **HIPAA** generally doesn't apply to a direct-to-consumer app, but it **does** apply if we act for clinics (the B2B2C phase). That would require BAAs and HIPAA-eligible infrastructure and AI vendors.

**Mitigations:** collect the minimum data; **no third-party ad pixels or SDKs on health screens**; separate opt-in consents; data export and deletion; encrypt sensitive fields; keep peptide logs on-device by default, as many competitors do; publish a breach-response plan.

### 5. Retention and commoditization 🟠

Only 5% of Health & Fitness apps reach $10K in revenue within two years (RevenueCat). Logging is a commodity, and Hevy, Strong, and MacroFactor are well loved. **Mitigation:** win on *integration* and *insight*: the weekly cross-domain report, a fast logging UX, community, and data import so switching is easy.

### 6. Platform dependency 🟡

Wearable APIs change terms or deprecate (Google Fit is moving to Health Connect and the Google Health API). Unofficial Garmin and MacroFactor wrappers can break or violate terms of service. LLM prices and models change. **Mitigation:** an abstraction layer per data source, official APIs only in production, a multi-model router, and cost monitoring per user.

### 7. Reputation 🟠

Peptides attract gray-market sellers and hype. Being associated with them could alienate mainstream users, app stores, and payment processors. **Mitigation:** an evidence-first brand, a public editorial policy, a named medical advisor, and no vendor relationships.

### 8. Data accuracy 🟡

Photo calorie estimates can be off by a wide margin. **Mitigation:** show confidence ranges; link every estimate to a USDA or Open Food Facts record that the user can edit; learn from user corrections.

## Pre-launch checklist

- [ ] Attorney review: peptide features, disclaimers, terms, privacy policy, MHMDA consent flows
- [ ] Medical advisor sign-off: sauna protocol limits, screening questions, red-flag list
- [ ] Safety red-team eval suite passing
- [ ] No ad SDKs on health data; data-flow map documented
- [ ] App Store review notes prepared; peptide module can be feature-flagged off
- [ ] Insurance bound (E&O + general liability)
- [ ] Regulatory watch job for FDA / 503A / WADA changes

## Sources

- BPC-157 status 2026 (law-firm and vendor commentary; confirm with FDA): https://djholtlaw.com/regulatory-alert-the-legal-status-of-bpc-157-in-compounding-and-clinical-practice/, https://spartacuslawfirm.com/can-you-still-compound-bpc-157-in-2026/, https://99puritypeptides.com/is-bpc-157-legal
- Becker's, peptide gray market: https://beckershospitalreview.com/glp-1s/the-100m-gray-market-of-peptides-5-notes
- Apple App Review Guidelines: https://developer.apple.com/app-store/review/guidelines/
- Apple developer forum on 1.4.2 dosage calculators: https://developer.apple.com/forums/thread/774177
- Apple developer forum on 1.4.1 rejections: https://developer.apple.com/forums/thread/807508
- FTC Health Breach Notification Rule: https://www.ftc.gov/business-guidance/resources/health-breach-notification-rule-basics-business
- Federal Register, HBNR final rule (2024): https://www.federalregister.gov/documents/2024/05/30/2024-10855/health-breach-notification-rule
- Washington MHMDA statute (RCW 19.373): https://lawfilesext.leg.wa.gov/Law/RCWPDF/RCW%20%2019%20%20TITLE/RCW%20%2019%20.373%20%20CHAPTER/RCW%20%2019%20.373%20%20COMBINEDCHAPTER.pdf
- IAPP, MHMDA overview: https://iapp.org/resources/article/washington-my-health-my-data-act-overview
- Orrick, first MHMDA lawsuit: https://www.orrick.com/fr-FR/Insights/2025/02/First-Lawsuit-Filed-Under-Washingtons-My-Health-My-Data-Act
- Sauna evidence: https://pubmed.ncbi.nlm.nih.gov/30077204/ (Mayo Clinic Proceedings review, 2018), https://pmc.ncbi.nlm.nih.gov/articles/PMC6262976 (BMC Medicine 2018), https://pmc.ncbi.nlm.nih.gov/articles/PMC10989710 (2024 review)
- RevenueCat, State of Subscription Apps 2025: https://www.revenuecat.com/state-of-subscription-apps-2025/
