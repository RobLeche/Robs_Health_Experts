# Knowledge folder: Dr. Helen, Medical Director (Sports Medicine Physician) (`medical-director`)

`medical-director` reads this folder **before every answer**. Put documents here that this agent should treat as the most authoritative, project-specific source for its work.

## What belongs here

- Clinical guidelines and position statements
- Screening questionnaires and red-flag lists
- Safety sign-off records
- Adverse-event and incident reports

## What does not belong here

- Passwords, API keys or other secrets.
- Real users' personal or health data. Use anonymized or aggregated examples.
- Peptide dosing protocols, vendor lists or sourcing information. Agents won't use them.
- General research that every agent needs. Put that in `docs/` instead.

## Tips

- Use Markdown, plain text or PDF. Give files clear names, such as `2026-12-heat-limits-v2.md`.
- Put a date and source at the top of each document, so the agent can cite it and spot stale material.
- Remove or archive outdated documents. The agent trusts whatever is here.
- Shared material can live in `docs/`. This folder is for what is specific to this role.
