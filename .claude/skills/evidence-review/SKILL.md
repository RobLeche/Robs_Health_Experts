---
name: evidence-review
description: Find, grade and cite health and fitness research (PubMed, ClinicalTrials.gov, systematic reviews, guidelines). Use when a claim, protocol or recommendation needs evidence or a citation.
---

# Evidence review

## Steps
1. **Frame the question** (PICO): population, intervention, comparison, outcome. Note who the answer is for (lifters, GLP-1 users, older adults).
2. **Search in this order:** systematic reviews and guidelines (ACSM, ISSN, AHA, NICE), then RCTs, then cohorts. Use PubMed / NCBI E-utilities, ClinicalTrials.gov and web search. Useful MCP references: `pubcrawl`, `biomcp`, `evipedia-mcp` (see `docs/05-free-plugins-apis.md`).
3. **Grade every source:**

| Grade | Source type | How to phrase it |
|---|---|---|
| A | Meta-analysis of RCTs, major clinical guideline | "Strong evidence shows..." |
| B | Individual human RCT | "A randomized trial found..." |
| C | Observational / cohort (e.g., Finnish KIHD sauna cohort) | "...is associated with..." |
| D | Animal, in-vitro, mechanistic | "Early animal evidence only; not established in humans" |
| E | Expert opinion, anecdote, vendor content | Not evidence. Do not cite as support. |

4. **Write the summary:** claim → grade → effect size and population → caveats → link → `Last reviewed: YYYY-MM-DD`.

## Red flags
- Vendor, "research peptide" seller or affiliate pages are never evidence.
- Check for retractions and conflicts of interest.
- Don't generalize from elite athletes or animals to typical users without saying so.
- Conflicting high-quality evidence: report both sides; don't pick the convenient one.

## Output template
```
Claim: ...
Evidence grade: A/B/C/D/E
Summary: ... (effect, population, duration)
Caveats: ...
Sources: [title](link), ...
Last reviewed: YYYY-MM-DD
```
