#!/usr/bin/env python3
"""Validate the Robs Health Experts agent team.

Checks every .claude/agents/*.md and .claude/skills/*/SKILL.md:
frontmatter parses, names are valid and unique, descriptions exist,
every preloaded skill exists and can be preloaded, and team size is 10-50.
Run from anywhere: python3 .claude/skills/agent-skill-authoring/scripts/validate_team.py
Exit code 0 = OK, 1 = errors.
"""
import os, re, sys

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", "..", "..", ".."))
AGENTS = os.path.join(ROOT, ".claude", "agents")
SKILLS = os.path.join(ROOT, ".claude", "skills")
NAME_RE = re.compile(r"^[a-z0-9][a-z0-9-]*$")
COLORS = {"red", "blue", "green", "yellow", "purple", "orange", "pink", "cyan"}
MODELS = {"sonnet", "opus", "haiku", "fable", "inherit"}

try:
    import yaml
    def parse(text):
        return yaml.safe_load(text) or {}
except ImportError:  # minimal fallback: key: value and "- item" lists
    def parse(text):
        data, key = {}, None
        for line in text.splitlines():
            if not line.strip() or line.lstrip().startswith("#"):
                continue
            if line.startswith("- ") or line.startswith("  - "):
                data.setdefault(key, [])
                if not isinstance(data[key], list):
                    data[key] = []
                data[key].append(line.split("- ", 1)[1].strip().strip("'\""))
            elif ":" in line:
                key, val = line.split(":", 1)
                key, val = key.strip(), val.strip().strip("'\"")
                data[key] = {"true": True, "false": False}.get(val.lower(), val) if val else []
        return data

def frontmatter(path):
    text = open(path, encoding="utf-8").read()
    if not text.startswith("---\n"):
        raise ValueError("frontmatter must start on line 1 with ---")
    end = text.find("\n---", 4)
    if end < 0:
        raise ValueError("frontmatter is not closed with ---")
    return parse(text[4:end]), text[end + 4:]

errors, warnings = [], []

skills = {}
for d in sorted(os.listdir(SKILLS)) if os.path.isdir(SKILLS) else []:
    p = os.path.join(SKILLS, d, "SKILL.md")
    if not os.path.isfile(p):
        continue
    try:
        fm, body = frontmatter(p)
    except Exception as e:
        errors.append(f"skill {d}: {e}"); continue
    name = fm.get("name", d)
    if name != d:
        errors.append(f"skill {d}: name '{name}' does not match folder")
    if not NAME_RE.match(d) or len(d) > 64:
        errors.append(f"skill {d}: name must be lowercase letters, digits and hyphens (max 64)")
    desc = str(fm.get("description", "")).strip()
    if not desc:
        errors.append(f"skill {d}: missing description")
    if len(desc) + len(str(fm.get("when_to_use", ""))) > 1536:
        warnings.append(f"skill {d}: description + when_to_use over 1,536 chars will be truncated")
    if body.count("\n") > 500:
        warnings.append(f"skill {d}: SKILL.md body over 500 lines; move reference material to supporting files")
    skills[d] = fm

agents = {}
for f in sorted(os.listdir(AGENTS)) if os.path.isdir(AGENTS) else []:
    if not f.endswith(".md"):
        continue
    p = os.path.join(AGENTS, f)
    try:
        fm, body = frontmatter(p)
    except Exception as e:
        errors.append(f"agent {f}: {e}"); continue
    name = fm.get("name")
    if not name:
        errors.append(f"agent {f}: missing name"); continue
    if not NAME_RE.match(name):
        errors.append(f"agent {f}: invalid name '{name}'")
    if name in agents:
        errors.append(f"agent {f}: duplicate name '{name}'")
    if f[:-3] != name:
        warnings.append(f"agent {f}: file name differs from name '{name}'")
    if not str(fm.get("description", "")).strip():
        errors.append(f"agent {name}: missing description")
    if fm.get("color") and fm["color"] not in COLORS:
        errors.append(f"agent {name}: color '{fm['color']}' not one of {sorted(COLORS)}")
    m = fm.get("model")
    if m and m not in MODELS and not str(m).startswith("claude-"):
        errors.append(f"agent {name}: unknown model '{m}'")
    sk = fm.get("skills") or []
    if isinstance(sk, str):
        sk = [s.strip() for s in sk.split(",") if s.strip()]
    if len(sk) > 32:
        errors.append(f"agent {name}: {len(sk)} skills; only the first 32 are preloaded")
    for s in sk:
        if s not in skills:
            errors.append(f"agent {name}: skill '{s}' does not exist in .claude/skills")
        elif skills[s].get("disable-model-invocation") is True:
            errors.append(f"agent {name}: skill '{s}' has disable-model-invocation and cannot be preloaded")
    if not body.strip():
        errors.append(f"agent {name}: empty system prompt")
    agents[name] = sk

for name in agents:
    if not os.path.isfile(os.path.join(ROOT, "knowledge", name, "README.md")):
        warnings.append(f"agent {name}: missing knowledge/{name}/README.md")

if not 10 <= len(agents) <= 50:
    errors.append(f"team has {len(agents)} agents; keep it between 10 and 50")
used = {s for sk in agents.values() for s in sk}
for s in skills:
    if s not in used and skills[s].get("user-invocable") is not True and "context" not in skills[s]:
        warnings.append(f"skill {s}: not preloaded by any agent")

print(f"Agents: {len(agents)}   Skills: {len(skills)}")
for w in warnings:
    print("WARN ", w)
for e in errors:
    print("ERROR", e)
print("OK" if not errors else f"{len(errors)} error(s)")
sys.exit(1 if errors else 0)
