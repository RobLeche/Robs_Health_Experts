---
name: agent-skill-authoring
description: Official Claude Code format rules and this project's conventions for creating or improving subagents (.claude/agents) and skills (.claude/skills), plus the team validator script. Use when adding, editing or reviewing agents or skills.
---

# Agent and skill authoring

## Subagents: `.claude/agents/<name>.md`
- YAML frontmatter on line 1. **Required:** `name` (lowercase-hyphen, unique, no `:`), `description` (when to delegate).
- Optional fields used here: `tools` (comma list; omit `Agent` for leaf experts), `model` (`opus` / `sonnet` / `haiku` / `inherit`), `skills` (list to preload, max 32; full content injected), `color`, `memory` (`project`), `maxTurns`, `effort`.
- Unknown fields are silently ignored: spell them exactly (camelCase like `maxTurns`, `disallowedTools`).
- Body = system prompt. Subagents also get CLAUDE.md but **not** the conversation, so prompts must stand alone.
- Keep descriptions short: combined descriptions over ~15K tokens trigger a startup warning.
- Nesting: subagents can spawn subagents up to 3 layers below main, if `Agent` is in their tools.

## Skills: `.claude/skills/<name>/SKILL.md`
- Frontmatter fields: `description` (key use first; description + when_to_use capped at 1,536 chars), optional `name`, `when_to_use`, `user-invocable`, `disable-model-invocation`, `allowed-tools`, `context: fork` + `agent`, `background`, `argument-hint`.
- Skills with `disable-model-invocation: true` **cannot be preloaded** into agents.
- Keep SKILL.md concise (< 500 lines); put long references in sibling files and link them.
- `$ARGUMENTS` substitutes user arguments.

## Project conventions
- Agent body sections: role line → Job → Focus → How you work → Guardrails → Output format → Colleagues.
- Every agent preloads `robs-health-context`. Leaf experts have no `Agent` tool; only `orchestrator` and `meta-agent` coordinate or build.
- Medical, legal, peptide and coordinating agents use `opus`; others `sonnet`.
- After changes, update: `team-directory` skill, `docs/expert-roster.md` (if roster changes), and the counts in `CLAUDE.md`.
- Validate: `python3 .claude/skills/agent-skill-authoring/scripts/validate_team.py`

## Improving an existing agent or skill
1. Read it and the skills it preloads.
2. Check: description specific enough to trigger? Tools minimal? Skills cover its job? Guardrails present? Output format clear?
3. Make targeted edits; don't rename without updating every reference.
4. Run the validator and report what changed and why.
