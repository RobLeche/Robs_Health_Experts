# Ask the medical director from code (Claude Agent SDK)

`ask-medical-director.mjs` is a small Node.js script built on the [Claude Agent SDK](https://code.claude.com/docs/en/agent-sdk/overview). It does five things:

1. Loads the `medical-director` agent from `../.claude/agents/medical-director.md`, including its model, tools, preloaded skills and system prompt.
2. Loads the agent's knowledge folder, `../knowledge/medical-director/`:
   - Text files (`.md`, `.txt`, `.csv`, `.json`, `.yaml`) are added to the prompt, up to 200 KB.
   - Other files, such as PDFs, are listed by path, and the agent reads them with its Read tool.
3. Turns these into an SDK [`AgentDefinition`](https://code.claude.com/docs/en/agent-sdk/subagents#agentdefinition-configuration).
4. Runs that definition as the main agent with `query()`, so the medical director answers directly.
5. Prints the medical director's answer to stdout, and the turn count and cost to stderr.

The agent can only use its own read-only tools (Read, Grep, Glob, WebSearch, WebFetch, Skill), and these run without permission prompts. It cannot write or run anything. The run loads the project `CLAUDE.md` and `.claude/skills/` through `settingSources: ["project"]`.

## Requirements

- Node.js 18.14 or newer (`node -v`)
- An Anthropic API key from the [Claude Console](https://platform.claude.com/)

## Install

Run this from the repository root:

```bash
cd sdk
```

```bash
npm install
```

## Set your API key

macOS or Linux, for the current terminal:

```bash
export ANTHROPIC_API_KEY="sk-ant-..."
```

Windows PowerShell:

```powershell
$env:ANTHROPIC_API_KEY = "sk-ant-..."
```

Don't put the key in a file that gets committed.

## Run

Ask a question:

```bash
node ask-medical-director.mjs "Is a 20-minute sauna session safe right after heavy squats for a healthy 35-year-old lifter? What should the app say?"
```

The same command through npm:

```bash
npm run ask -- "What red-flag symptoms should stop a workout immediately?"
```

To see which tools the agent uses while it works, add `--verbose`. The tool calls print to stderr:

```bash
node ask-medical-director.mjs --verbose "Which onboarding screening questions do we need before unlocking the sauna tracker?"
```

To check the setup without calling the API, use `--dry-run`. It loads the agent and its knowledge folder, checks that every preloaded skill exists, and prints the options it would send. It needs no API key and costs nothing:

```bash
npm run check
```

## What to expect

- The answer uses the team format: **Answer**, **Reasoning and evidence**, **Risks and open questions** and **Handoffs**.
- It is signed "Dr. Helen (medical-director)".
- The medical director runs on opus. One test question took 8 turns and cost about $0.20. Cost depends on the question.
- If you add documents to `knowledge/medical-director/`, the next run picks them up automatically.

## Exit codes

| Code | Meaning |
|---|---|
| 0 | Answer printed, or `--dry-run` passed |
| 1 | Error: missing API key, a missing skill, or the run failed |
| 2 | No question given |

## Use it for another agent

Change `AGENT_NAME` at the top of `ask-medical-director.mjs` to any file name in `.claude/agents/`, without `.md`. For example, use `sauna-expert`. The script loads that agent's file and its `knowledge/<agent-name>/` folder.
