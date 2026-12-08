# Robs Health Experts web app

A web chat for your expert team:

- **Sidebar:** all 42 agents, with each agent's first name, role, model (opus, sonnet or haiku) and voice. Hover a card to see its working style.
- **Chat with one expert:** streams that expert's answer. Each expert keeps its own conversation.
- **Ask the whole team:** Lex (the orchestrator) chooses the experts and writes each one a brief. The experts answer in parallel, and you can open each report. Lex then combines them into one answer.
- **Light, dark or auto:** switch themes at the bottom of the sidebar. Auto follows your device setting. The look is frosted glass over a cedar sauna wall; devices that turn off transparency get solid panels instead.

Conversations are saved in your browser's local storage. **New chat** clears the current one.

## How it works

```
Browser (React, web/src)                    Netlify Functions (web/netlify/functions)          Claude API
  sidebar + chat  ── POST /api/chat ──────────►  chat.mjs            ── stream ──────────────►  agent's model
  "whole team"    ── POST /api/team-plan ─────►  team-plan.mjs       ── panel as JSON ───────►  orchestrator (opus)
                  ── POST /api/chat × N ──────►  chat.mjs (team mode, in parallel) ─────────►  each expert's model
                  ── POST /api/team-synthesize ►  team-synthesize.mjs ── stream ─────────────►  orchestrator (opus)
```

- **Build step:** `scripts/generate-data.mjs` reads `.claude/agents/`, `.claude/skills/`, `knowledge/`, `CLAUDE.md` and `docs/` from this repository and writes two generated files.
  - `src/generated/agents.json` holds the card data shown in the browser.
  - `server/generated/agents-data.mjs` holds the full system prompts. Only the functions use it, so no prompt is sent to the browser.
  - When you push a change to an agent, skill, knowledge file or doc, the next deploy picks it up.
- **Your API key** is read only by the functions, from the `ANTHROPIC_API_KEY` environment variable in Netlify. It never reaches the browser.
- **What each expert receives:**
  - its own agent prompt and preloaded skills;
  - the text files in its knowledge folder;
  - `CLAUDE.md` and the research docs.
  
  The shared part comes first and is cached, so repeat questions cost less.
- **Files that aren't loaded:** PDFs and other binary files in a knowledge folder are listed for the expert but not sent. The header shows which ones.
- **Models:** opus → `claude-opus-5-5`, sonnet → `claude-sonnet-5-5`, haiku → `claude-haiku-5-5`. Opus and Sonnet requests turn on Anthropic's server-side refusal fallback.
- **No tools:** the experts can't browse the web or read files in the web app; they say so when that matters. For tool-using runs, use Claude Code (see `CLAUDE.md`) or `sdk/`.
- **Time limit:** Netlify stops a function after 60 seconds. Each step stops writing at about 52 seconds and tells you, so you can reply "continue". That's why "Ask the whole team" runs as separate steps.

## Deploy to Netlify (step by step)

You need a [Netlify](https://www.netlify.com/) account and an Anthropic API key from the [Claude Console](https://platform.claude.com/) (**API keys** page). The key is used only inside Netlify.

1. **Connect the repository.** In Netlify, choose **Add new project → Import an existing project → GitHub**, then pick `RobLeche/Robs_Health_Experts`. Authorize the Netlify GitHub app if asked.
2. **Leave the build settings alone.** Netlify reads `netlify.toml` at the root of the repo:
   - base directory `web`
   - build command `npm run build`
   - publish directory `dist`
   - functions directory `netlify/functions`
   - Node 22
   
   If the form shows values, they should already match. Don't type over them.
3. **Add your API key** before the first deploy. On the same screen, choose **Add environment variables**, or after creating the project go to **Project configuration → Environment variables → Add a variable**.
   - **Key:** `ANTHROPIC_API_KEY`
   - **Value:** your key (starts with `sk-ant-`)
   - **Scopes:** at least **Functions**. Mark it as a secret if offered.
4. **Recommended: add a passcode.** Without one, anyone who finds your site's URL can spend your API credits. Add a second variable:
   - **Key:** `APP_PASSCODE`
   - **Value:** any passphrase you choose
   
   The app asks for it the first time you send a message and remembers it in that browser.
5. **Deploy.** Click **Deploy**. Later, use **Deploys → Trigger deploy → Deploy site**. If you added or changed a variable after the last deploy, deploy again so the functions pick it up.
6. **Open the site** at the `*.netlify.app` URL Netlify shows. Pick an expert and ask something, or use **Ask the whole team**.

Every push to `main` redeploys automatically.

### Check it is working

- In Netlify, open **Logs → Functions** and choose `chat`, `team-plan` or `team-synthesize` to see errors.
- "The Anthropic API key was rejected" means `ANTHROPIC_API_KEY` is wrong or missing. Fix it, then redeploy.
- "Passcode required" means `APP_PASSCODE` is set. Enter it when the app asks.
- To control spending, set a monthly spend limit in the Claude Console.

## Run it on your computer

You need Node.js 20 or newer. Run these from the repository root.

```bash
npm install -g netlify-cli
```

```bash
npm --prefix web install
```

```bash
export ANTHROPIC_API_KEY="sk-ant-..."
```

```bash
netlify dev
```

Open http://localhost:8888. `netlify dev` runs Vite with hot reload and the functions together. Running `npm run dev` inside `web/` alone starts only the front end, so the chat won't have an API to call.

If you have linked the folder to your Netlify project with `netlify link`, `netlify dev` can also read `ANTHROPIC_API_KEY` from Netlify instead of your shell.

## Costs (estimates)

Prices are per million input/output tokens: Opus $4/$20, Sonnet $2/$10, Haiku $0.10/$0.50.

- **Each expert's prompt** is about 25–35K tokens of shared context plus its own instructions. The shared part is cached for about 5 minutes after use, so a follow-up within that window costs much less.
- **One question to one expert** costs roughly $0.02–0.15, depending on the model and the answer length.
- **"Ask the whole team"** makes 2 Opus calls (plan and combine) plus one call per expert. Expect roughly $0.20–0.80 per question.

## Files

| Path | What |
|---|---|
| `../netlify.toml` | Netlify build, functions and dev settings |
| `scripts/generate-data.mjs` | Reads the agents, skills, knowledge folders and docs at build time |
| `netlify/functions/chat.mjs` | Streams one expert's answer |
| `netlify/functions/team-plan.mjs` | The orchestrator picks the panel and writes the briefs |
| `netlify/functions/team-synthesize.mjs` | The orchestrator combines the reports |
| `server/claude.mjs` | Claude API calls, streaming, caching, time limit, passcode, input checks |
| `src/App.jsx`, `src/styles.css`, `src/api.js` | The React app |
