---
name: security-and-privacy-engineering
description: Implement encryption, access control, on-device storage, secrets handling, data export/deletion and breach response for health data. Use for security design, reviews or incidents.
---

# Security and privacy engineering

## Controls
- TLS everywhere; encryption at rest; field-level encryption for highly sensitive data (protocol logs, screening answers)
- Peptide/protocol logs on-device by default; cloud sync only with explicit consent
- Postgres row-level security; least-privilege service keys; secrets in a vault, never in code
- Logs and analytics without health data; PII scrubbing in error reports
- Third-party SDK review: no ad or tracking SDKs on health screens
- Data export and deletion within stated timelines; deletion propagates to backups per policy
- Dependency and secret scanning in CI; MFA for all admin access

## Breach response (confirm timelines with health-tech-attorney)
1. Contain and preserve evidence
2. Assess what data and how many users
3. FTC Health Breach Notification Rule: notify affected users without unreasonable delay and no later than 60 days; notify the FTC (and media for 500+ in a state) per the rule
4. State-law notices (including Washington)
5. Post-incident review and fixes

Remember: under the amended HBNR, an **unauthorized disclosure** (for example, sending health data to an ad platform) is a breach even without a hack.
