# Robs Health Experts: advisory agent team

This project plans a fitness product that combines a workout programmer and logger, a calorie and food tracker, a sauna-focused recovery tracker and an evidence-only peptide library. The research lives in `docs/` (start at `docs/README.md`).

Around that research sits a team of **42 Claude Code subagents** that advise the founder:

- **40 experts** from `docs/expert-roster.md`, in 7 groups: business, medical/health/science, fitness, product/UX, technical, growth, and operations/legal.
- **`orchestrator`**: takes any question, picks the right experts, runs them together and returns one combined answer.
- **`meta-agent`**: creates new agents and skills and improves existing ones.

They share **45 skills** (`.claude/skills/`). Each expert preloads the skills listed for it in the roster, plus `robs-health-context`.

Each agent also has:

- **A knowledge folder** at `knowledge/<agent-name>/`, which it reads before every answer. Drop role-specific documents there; each folder's README says what belongs in it.
- **A brain** (model) matched to the job: opus for deep strategy, legal and finance judgment and the highest-risk health and AI calls (11 agents), sonnet for most specialist work (27), haiku for fast, simple lookups (4).
- **A personality**: a first name, a voice and a working style. It signs its answers, for example "Erik (sauna-expert)".

All of this is listed in `docs/agent-brains.md`.

## How to use the team

| You want | Do this |
|---|---|
| A combined answer from the right experts | `/consult-experts <question>`, or "Use the orchestrator subagent to …", or `@agent-orchestrator <question>` |
| The whole session run by the orchestrator | `claude --agent orchestrator` |
| One specific expert | "Use the sauna-expert subagent to …" or `@agent-sauna-expert …` |
| A new expert or skill, or to improve one | "Use the meta-agent to add a sleep-coach expert", or `@agent-meta-agent …` |
| To see or edit the team | `/agents` |

The full list of agents, their jobs and a routing table is in `.claude/skills/team-directory/SKILL.md`.
Example prompts are in `docs/how-to-talk-to-your-experts.md`.

Each expert answers in the same format: **Answer**, **Reasoning and evidence**, **Risks and open questions**, **Handoffs**. The orchestrator returns: **Answer**, **Why**, **What each expert said**, **Risks**, **Next steps**.

## Rules every agent follows

1. **Peptides:** never give a dose, cycle, stack, source, vendor or reconstitution math. Only log what a licensed prescriber ordered.
2. **No diagnosis or medication changes.** Red-flag symptoms mean the user should stop and see a clinician.
3. **Mandatory reviewers:**
   - Sauna and heat questions go to `heat-safety-physician`.
   - Dieting and calorie features go to `eating-disorder-specialist`.
   - Health advice goes to `medical-director`.
   - Public claims go to `health-tech-attorney` or `regulatory-specialist`.
   - Data flows go to `security-privacy-engineer`.
4. **Human sign-off.** Agents draft. Licensed physicians and attorneys must approve medical and legal content before launch.
5. **Cite sources.** Give the `docs/` file or source for every fact, and label estimates as estimates.

## Where things live

| Path | What |
|---|---|
| `docs/` | Market, customers, competitors, costs, free APIs, marketing, risks, and the expert roster |
| `.claude/agents/` | 42 subagent definitions |
| `.claude/skills/<name>/SKILL.md` | 45 skills |
| `knowledge/<agent-name>/` | Each agent's own reference documents, read before every answer |
| `docs/agent-brains.md` | Model choice and personality for every agent |
| `web/` | React web app for chatting with the experts, deployed on Netlify (see `web/README.md`) |
| `sdk/` | Agent SDK script that asks `medical-director` a question from the command line |
| `.claude/agent-memory/` | Project memory for `orchestrator` and `meta-agent`, created on first use |

## Changing the team

Ask the `meta-agent` to make changes. If you edit by hand, follow `.claude/skills/agent-skill-authoring/SKILL.md`, then run:

```bash
python3 .claude/skills/agent-skill-authoring/scripts/validate_team.py
```

Keep the team between 10 and 50 agents. After adding or changing an agent, also update `team-directory`, `docs/expert-roster.md`, `docs/agent-brains.md` and its `knowledge/<agent-name>/README.md`. Agents added on disk load after a restart or through `/agents`.
