# How to talk to your experts

You have 42 agents in `.claude/agents/`: 40 experts, the **orchestrator** and the **meta-agent**. This page shows three ways to use them:

1. Ask one expert.
2. Ask a question that pulls in several experts and get one combined answer.
3. Ask the whole team.

Run every example from a Claude Code session started in this project folder.

---

## 1. Ask one specific expert

Use this when the question clearly sits in one person's lane. There are two ways to do it.

**@-mention.** This guarantees that expert answers:

```text
@agent-sauna-expert What's a sensible starting sauna protocol for someone new to it who lifts 4 days a week?
```

**Plain English.** Name the expert and Claude delegates to them:

```text
Use the finance-lead subagent to estimate our break-even point if Pro costs $12.99/month and AI costs $0.50 per active user.
```

Other one-expert examples:

```text
@agent-peptide-expert Summarize the current regulatory status of BPC-157 and what our evidence library is allowed to say about it.
```

```text
@agent-ux-ui-designer Sketch the flow for logging a set in one tap, including what happens when the user is offline.
```

Every expert replies in the same four parts:

- **Answer**
- **Reasoning and evidence**
- **Risks and open questions**
- **Handoffs:** who else should weigh in

If a handoff matters, ask that expert next, or switch to the orchestrator.

> The agent names are the IDs in [expert-roster.md](expert-roster.md), written in lowercase with hyphens. Examples: `heat-safety-physician`, `sports-dietitian`, `health-tech-attorney`. The full list is in `.claude/skills/team-directory/SKILL.md`. Type `/agents` to browse them.

---

## 2. Several experts, one combined answer (through the orchestrator)

Use this for any question that crosses disciplines. The orchestrator:

1. picks the experts;
2. briefs them;
3. runs them in parallel where it can;
4. settles disagreements, with safety beating growth;
5. returns one answer in five parts: **Answer**, **Why**, **What each expert said**, **Risks** and **Next steps**.

Start each prompt with `/consult-experts`, `@agent-orchestrator`, or "Use the orchestrator subagent to…". All three work the same way.

### Example prompt A: designing a feature that touches health

```text
/consult-experts Design the sauna session logger and "heat dose" score for the MVP. Users should be able to log temperature, duration and rounds, see how sauna affects next-day recovery, and never be nudged into unsafe sessions. Give me the scoring formula, the safety limits, the screens, and what data we need from wearables.
```

**Experts it will likely bring in** (the orchestrator decides each time):
- `sauna-expert` designs the protocols and the score.
- `heat-safety-physician` sets the limits and contraindications. This review is required for any heat question.
- `recovery-scientist` links sessions to HRV and sleep.
- `ux-ui-designer` designs the logger screens.
- `integrations-engineer` covers WHOOP, Oura and Apple Health data.
- `medical-director` signs off on the health guidance.

### Example prompt B: a peptide question with legal and product risk

```text
@agent-orchestrator A beta user asked why we won't tell them how much BPC-157 to take, and they're threatening to leave for an app that will. How should the product respond, in-app and in support? What can the peptide library say, and what should our policy and copy look like?
```

**Experts it will likely bring in** (the orchestrator decides each time):
- `peptide-expert` and `regulatory-specialist` give the evidence and regulatory status. This review is required for any peptide question.
- `health-tech-attorney` covers liability and claims.
- `ux-writer` drafts the in-app wording.
- `support-lead` writes the support macro and decides when to escalate.
- `fitness-business-strategist` weighs the churn risk.

The orchestrator removes any dosing or sourcing detail before it answers.

### Example prompt C: nutrition for GLP-1 users

```text
Use the orchestrator subagent to plan how our calorie and food tracker should work for people on a prescribed GLP-1 who lift weights. I want protein targets, minimum calorie floors, how the Training Programmer should adjust, how we avoid triggering disordered eating, and what we must never say about the medication.
```

**Experts it will likely bring in** (the orchestrator decides each time):
- `sports-dietitian` sets the targets.
- `clinical-pharmacist` covers GLP-1 side effects that affect training and food.
- `eating-disorder-specialist` designs the floors and a No-Numbers mode. This review is required for any dieting question.
- `strength-coach` covers the program adjustments.
- `medical-director` handles the red flags.
- `health-tech-attorney` covers the medication claims.

### Example prompt D: launch plan with a budget

```text
/consult-experts We have $15K and 12 weeks. Give me a launch plan for the iOS beta: what ships in the MVP, how we get the first 1,000 users, what it costs per month to run, what has to be true before we spend on paid ads, and what could get us rejected from the App Store.
```

**Experts it will likely bring in** (the orchestrator decides each time):
- `product-manager` sets the MVP scope.
- `growth-lead`, `community-manager` and `seo-content-strategist` cover acquisition.
- `finance-lead` covers the budget and costs. This review is required for any money question.
- `aso-specialist` and `regulatory-specialist` cover App Store guidelines 1.4.1 and 1.4.2.
- `cto-architect` covers build cost.

### Tips for multi-expert prompts

- **Say what you want back.** For example: "give me the formula, the limits and the screens." The orchestrator turns this into briefs for each expert.
- **Include your constraints.** Budget, timeline, platform and audience all change who gets brought in.
- **Name experts if you want them included:** "…and make sure the physical-therapist reviews the program."
- **Follow up in the same conversation:** "Ask the heat-safety-physician to tighten the limits for users over 60."

---

## 3. Ask the whole team

`/consult-experts` always gives the orchestrator the whole team to choose from. It normally brings in only the 2–6 experts a question needs, because that is faster, cheaper and clearer.

To get the view of every discipline, say so explicitly:

```text
/consult-experts Bring in one lead expert from every group (business, medical, fitness, product/UX, technical, growth, operations/legal). Question: what are the five biggest reasons this product could fail in its first year, and what should we do about each one now?
```

To make every expert weigh in, ask for a full team review:

```text
@agent-orchestrator Run a full team review of docs/07-risks.md. Ask every expert on the team to flag the single biggest risk in their area that the document misses or underrates, then merge their answers into one ranked list with an owner for each item.
```

A full team review starts up to 40 subagents. It is slower and costs much more than a normal question, and Claude Code runs at most about 20 subagents at once by default, so the orchestrator works through them in waves. Use it for big checkpoints such as a pre-launch review, not for everyday questions.

**Run the whole session through the orchestrator.** Every message you send then goes to the team:

```bash
claude --agent orchestrator
```

---

## Changing the team

Ask the meta-agent to change the team:

```text
@agent-meta-agent Add a "sleep coach" expert who designs bedtime routines and works with the recovery-scientist. Reuse existing skills where you can, and update the team directory and roster.
```

After any change, check the team:

```bash
python3 .claude/skills/agent-skill-authoring/scripts/validate_team.py
```

New or changed agents load after a restart or through `/agents`.
