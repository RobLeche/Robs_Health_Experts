---
name: privacy-law-compliance
description: Apply the FTC Health Breach Notification Rule, Washington My Health My Data Act, other state health-data laws, GDPR and HIPAA (for clinic partnerships) to features and data flows. Use for privacy, consent or data-sharing questions.
---

# Privacy law compliance (research aid, not legal advice)

## Laws that matter
| Law | Why it applies | Key duties |
|---|---|---|
| FTC Health Breach Notification Rule (amended 2024) | Health apps outside HIPAA | Notify users, FTC (and media at scale) after breaches; unauthorized disclosure counts as a breach |
| Washington My Health My Data Act (RCW 19.373) | Broad "consumer health data" incl. fitness | Separate consent to collect and to share; consumer rights; no geofencing near health facilities; private right of action |
| Other state laws (e.g., Nevada, Connecticut) | Similar consumer health data rules | Track and comply |
| GDPR / UK GDPR | If EU/UK users | Health = special category; explicit consent; DPIA |
| HIPAA | Only when acting for clinics (B2B2C) | BAAs, HIPAA-eligible vendors |
| COPPA | Children | We block under 18 |

## Feature checklist
- [ ] Data map: what, why, where stored, who receives it
- [ ] Consent screens: collect vs share, separate and revocable
- [ ] No ad pixels/SDKs touching health data
- [ ] Export and deletion work end to end
- [ ] Privacy policy and consumer health data policy match reality
- [ ] Breach plan current

Escalate novel questions to `health-tech-attorney`.
