import { useEffect, useRef, useState } from "react";
import Markdown from "react-markdown";
import remarkGfm from "remark-gfm";
import data from "./generated/agents.json";
import { ArrowUp, Check, ChevronRight, CircleAlert, Menu, Monitor, Moon, Search, SquarePen, Sun, Users } from "lucide-react";
import { askAgent, planTeam, synthesizeTeam, PasscodeError, getPasscode, setPasscode } from "./api.js";
import { useTheme } from "./theme.js";

const TEAM = "team";
const STORE_KEY = "rhe-chats-v1";
const AGENTS = Object.fromEntries(data.agents.map((a) => [a.name, a]));
const ORCH = AGENTS.orchestrator;

const MODEL_INFO = {
  opus: "Opus: deep strategy, legal, finance and the highest-risk health and AI calls",
  sonnet: "Sonnet: specialist work",
  haiku: "Haiku: fast, simple tasks",
};

function loadChats() {
  try {
    return JSON.parse(localStorage.getItem(STORE_KEY)) ?? {};
  } catch {
    return {};
  }
}

// Turn a stored chat into the alternating user/assistant history the API expects,
// skipping any exchange whose answer failed or is empty.
function apiHistory(chat) {
  const out = [];
  for (let i = 0; i + 1 < chat.length; i += 2) {
    const [u, a] = [chat[i], chat[i + 1]];
    if (u.role === "user" && a.role === "assistant" && a.content?.trim()) {
      out.push({ role: "user", content: u.content }, { role: "assistant", content: a.content });
    }
  }
  return out;
}

function teamHistory(chat) {
  const out = [];
  for (let i = 0; i + 1 < chat.length; i += 2) {
    const [u, t] = [chat[i], chat[i + 1]];
    if (u.role === "user" && t.role === "team" && t.final?.trim()) out.push({ question: u.content, answer: t.final });
  }
  return out;
}

export default function App() {
  const [selected, setSelected] = useState(TEAM);
  const [chats, setChats] = useState(loadChats);
  const [busy, setBusy] = useState({});
  const [filter, setFilter] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);
  const [needPass, setNeedPass] = useState(false);
  const [theme, setTheme] = useTheme();
  const [draft, setDraft] = useState(null);

  useEffect(() => {
    localStorage.setItem(STORE_KEY, JSON.stringify(chats));
  }, [chats]);

  const chat = chats[selected] ?? [];

  // Update the last message in one chat (functional, so concurrent streams don't clobber each other).
  const patchLast = (key, fn) =>
    setChats((prev) => {
      const list = [...(prev[key] ?? [])];
      list[list.length - 1] = fn(list[list.length - 1]);
      return { ...prev, [key]: list };
    });

  const handleError = (key, err) => {
    if (err instanceof PasscodeError) setNeedPass(true);
    patchLast(key, (m) => ({ ...m, status: "error", error: err.message }));
  };

  async function sendToAgent(key, text) {
    const history = [...apiHistory(chat), { role: "user", content: text }];
    setChats((prev) => ({
      ...prev,
      [key]: [...(prev[key] ?? []), { role: "user", content: text }, { role: "assistant", content: "", status: "waiting", notices: [] }],
    }));
    try {
      await askAgent(key, history, (ev) => patchLast(key, (m) => applyEvent(m, ev, "content")));
      patchLast(key, (m) => ({ ...m, status: m.status === "error" ? "error" : "done" }));
    } catch (err) {
      handleError(key, err);
    }
  }

  async function sendToTeam(text) {
    const history = teamHistory(chat);
    setChats((prev) => ({
      ...prev,
      [TEAM]: [...(prev[TEAM] ?? []), { role: "user", content: text }, { role: "team", status: "planning", panel: [], final: "", notices: [] }],
    }));
    try {
      const plan = await planTeam(text, history);
      const panel = plan.panel.map((p) => ({ ...p, text: "", status: "waiting", notices: [] }));
      patchLast(TEAM, (m) => ({ ...m, status: "consulting", approach: plan.approach, panel }));

      const patchExpert = (agent, fn) =>
        patchLast(TEAM, (m) => ({ ...m, panel: m.panel.map((p) => (p.agent === agent ? fn(p) : p)) }));

      const reports = await Promise.all(
        panel.map(async (p) => {
          let collected = "";
          try {
            await askAgent(p.agent, [{ role: "user", content: p.brief }], (ev) => {
              if (ev.type === "text") collected += ev.text;
              patchExpert(p.agent, (x) => applyEvent(x, ev, "text"));
            }, "team");
            patchExpert(p.agent, (x) => ({ ...x, status: x.status === "error" ? "error" : "done" }));
          } catch (err) {
            if (err instanceof PasscodeError) setNeedPass(true);
            patchExpert(p.agent, (x) => ({ ...x, status: "error", error: err.message }));
          }
          return { agent: p.agent, text: collected };
        }),
      );

      patchLast(TEAM, (m) => ({ ...m, status: "combining" }));
      await synthesizeTeam({ question: text, approach: plan.approach, reports, history }, (ev) =>
        patchLast(TEAM, (m) => applyEvent(m, ev, "final")),
      );
      patchLast(TEAM, (m) => ({ ...m, status: m.status === "error" ? "error" : "done" }));
    } catch (err) {
      handleError(TEAM, err);
    }
  }

  async function send(text) {
    const key = selected;
    if (!text.trim() || busy[key]) return;
    setBusy((b) => ({ ...b, [key]: true }));
    try {
      if (key === TEAM) await sendToTeam(text);
      else await sendToAgent(key, text);
    } finally {
      setBusy((b) => ({ ...b, [key]: false }));
    }
  }

  const clearChat = () => setChats((prev) => ({ ...prev, [selected]: [] }));

  const pick = (key) => {
    setSelected(key);
    setMenuOpen(false);
  };

  return (
    <div className={`app ${menuOpen ? "menu-open" : ""}`}>
      <div className="backdrop" aria-hidden />
      <Sidebar selected={selected} onPick={pick} filter={filter} setFilter={setFilter} busy={busy} theme={theme} setTheme={setTheme} />
      <button className="scrim" aria-label="Close the expert list" tabIndex={-1} onClick={() => setMenuOpen(false)} />
      <main className="main">
        <ChatHeader selected={selected} onMenu={() => setMenuOpen((o) => !o)} onClear={clearChat} canClear={chat.length > 0 && !busy[selected]} />
        <Conversation selected={selected} chat={chat} onExample={(text) => setDraft({ key: selected, text, at: Date.now() })} />
        <Composer key={selected} selected={selected} busy={!!busy[selected]} onSend={send} draft={draft?.key === selected ? draft : null} />
      </main>
      {needPass && <PasscodeDialog onClose={() => setNeedPass(false)} />}
    </div>
  );
}

// Apply one streamed event to a message-like object; `field` is where the answer text goes.
function applyEvent(m, ev, field) {
  switch (ev.type) {
    case "status":
      return { ...m, status: m[field] ? "writing" : "thinking" };
    case "text":
      return { ...m, status: "writing", [field]: (m[field] ?? "") + ev.text };
    case "notice":
      return { ...m, notices: [...(m.notices ?? []), ev.text] };
    case "error":
      return { ...m, status: "error", error: ev.message };
    default:
      return m;
  }
}

function initials(a) {
  return a.firstName.replace(/^Dr\.\s*/, "").slice(0, 1);
}

function ModelTag({ model }) {
  return (
    <span className={`model model-${model}`} title={MODEL_INFO[model]}>
      {model}
    </span>
  );
}

function Avatar({ agent, team, size = "" }) {
  return <span className={`avatar ${size} ${team ? "avatar-team" : ""}`}>{initials(agent)}</span>;
}

const THEMES = [
  { id: "auto", label: "Match the system", Icon: Monitor },
  { id: "light", label: "Light", Icon: Sun },
  { id: "dark", label: "Dark", Icon: Moon },
];

function ThemeSwitch({ theme, setTheme }) {
  return (
    <div className="theme-switch" role="radiogroup" aria-label="Theme">
      {THEMES.map(({ id, label, Icon }) => (
        <button key={id} role="radio" aria-checked={theme === id} className={theme === id ? "on" : ""} onClick={() => setTheme(id)} title={label}>
          <Icon size={16} strokeWidth={1.5} aria-hidden />
          <span>{id === "auto" ? "Auto" : label}</span>
        </button>
      ))}
    </div>
  );
}

function Sidebar({ selected, onPick, filter, setFilter, busy, theme, setTheme }) {
  const q = filter.trim().toLowerCase();
  const visible = data.agents.filter(
    (a) => a.name !== "orchestrator" && (!q || [a.firstName, a.title, a.name, a.voice, a.group].join(" ").toLowerCase().includes(q)),
  );
  return (
    <aside className="sidebar pane">
      <div className="brand">
        <img className="brand-mark" src="/favicon.svg" alt="" />
        <div>
          <div className="brand-name">Robs Health Experts</div>
          <div className="brand-sub">{data.agents.length} advisers</div>
        </div>
      </div>

      <button className={`team-card ${selected === TEAM ? "active" : ""}`} onClick={() => onPick(TEAM)}>
        <span className="team-icon"><Users size={18} strokeWidth={1.5} aria-hidden /></span>
        <span className="team-text">
          <span className="team-title">Ask the whole team</span>
          <span className="team-sub">{ORCH.firstName} picks the experts and combines their answers</span>
        </span>
        {busy[TEAM] && <span className="live" aria-label="working" />}
      </button>

      <label className="search">
        <Search size={16} strokeWidth={1.5} aria-hidden />
        <input placeholder="Search experts" value={filter} onChange={(e) => setFilter(e.target.value)} />
      </label>

      <nav className="roster">
        {data.groups.map((g) => {
          const items = visible.filter((a) => a.group === g);
          if (!items.length) return null;
          return (
            <section key={g}>
              <h3>{g}</h3>
              {items.map((a) => (
                <button key={a.name} className={`agent-card ${selected === a.name ? "active" : ""}`} onClick={() => onPick(a.name)} title={`${a.voice}\n\n${a.workingStyle}`}>
                  <Avatar agent={a} />
                  <span className="agent-text">
                    <span className="agent-line">
                      <span className="agent-name">{a.firstName}</span>
                      <ModelTag model={a.model} />
                    </span>
                    <span className="agent-role">{a.title}</span>
                    <span className="agent-voice">{a.voice}</span>
                  </span>
                  {busy[a.name] && <span className="live" aria-label="working" />}
                </button>
              ))}
            </section>
          );
        })}
        {!visible.length && <p className="roster-empty">No expert matches “{filter}”</p>}
      </nav>

      <ThemeSwitch theme={theme} setTheme={setTheme} />
    </aside>
  );
}

function ChatHeader({ selected, onMenu, onClear, canClear }) {
  const team = selected === TEAM;
  const a = team ? ORCH : AGENTS[selected];
  return (
    <header className="chat-header pane">
      <button className="icon-btn menu-btn" onClick={onMenu} aria-label="Show experts">
        <Menu size={18} strokeWidth={1.5} aria-hidden />
      </button>
      {team ? (
        <span className="avatar big avatar-team"><Users size={20} strokeWidth={1.5} aria-hidden /></span>
      ) : (
        <Avatar agent={a} size="big" />
      )}
      <div className="who">
        <div className="who-line">
          <h1>{team ? "The whole team" : a.firstName}</h1>
          <span className="who-role">{team ? `Chaired by ${a.firstName}, ${a.title}` : a.title}</span>
          <ModelTag model={a.model} />
        </div>
        <p className="who-detail">
          {team ? (
            <>{a.firstName} picks the right experts for your question, sends each a brief, and they answer in parallel. {a.firstName} then combines their answers into one.</>
          ) : (
            <>
              <span className="who-voice">{a.voice}</span> {a.workingStyle}
            </>
          )}
        </p>
        {!team && (
          <p className="who-knowledge">
            <span className="mono">{a.name}</span> · {a.knowledgeDocs.length ? `${a.knowledgeDocs.length} knowledge document${a.knowledgeDocs.length > 1 ? "s" : ""} loaded` : "No knowledge documents yet"}
            {a.knowledgeOther.length > 0 && ` · not loaded here: ${a.knowledgeOther.map((p) => p.split("/").pop()).join(", ")}`}
          </p>
        )}
      </div>
      <button className="ghost" onClick={onClear} disabled={!canClear}>
        <SquarePen size={16} strokeWidth={1.5} aria-hidden />
        <span>New chat</span>
      </button>
    </header>
  );
}

function Conversation({ selected, chat, onExample }) {
  const end = useRef(null);
  useEffect(() => {
    end.current?.scrollIntoView({ block: "end" });
  }, [chat]);
  const team = selected === TEAM;
  const a = team ? ORCH : AGENTS[selected];

  if (!chat.length) {
    const examples = team ? TEAM_EXAMPLES : [`What should I know first about ${a.title.toLowerCase()} questions for this product?`, "What are the biggest risks in your area right now?"];
    return (
      <div className="conversation empty">
        <div className="empty-card pane">
          <h2>{team ? "Ask the whole team" : `Ask ${a.firstName}`}</h2>
          <p>{team ? "Best for questions that cross disciplines, like a feature that touches health, product and legal" : a.description}</p>
          <div className="examples">
            {examples.map((ex) => (
              <button key={ex} className="example" onClick={() => onExample(ex)}>
                <span>{ex}</span>
                <ChevronRight size={16} strokeWidth={1.5} aria-hidden />
              </button>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="conversation">
      {chat.map((m, i) =>
        m.role === "user" ? (
          <div key={i} className="msg user">
            <div className="bubble">{m.content}</div>
          </div>
        ) : m.role === "team" ? (
          <TeamMessage key={i} m={m} />
        ) : (
          <div key={i} className="msg assistant">
            <div className="msg-from">
              <Avatar agent={a} size="small" />
              {a.firstName}
            </div>
            <AnswerBody text={m.content} status={m.status} notices={m.notices} error={m.error} />
          </div>
        ),
      )}
      <div ref={end} />
    </div>
  );
}

const TEAM_EXAMPLES = [
  "Design the sauna session logger and heat-dose score for the MVP. What are the safety limits?",
  "How should the calorie tracker work for people on a prescribed GLP-1 who lift weights?",
  "We have $15K and 12 weeks. What's the launch plan for the iOS beta?",
];

function StatusLine({ status }) {
  const label = { waiting: "Waiting", thinking: "Thinking", planning: "Choosing the experts", consulting: "Experts are working", combining: "Combining the answers" }[status];
  return label ? (
    <div className="status">
      <span className="spinner" aria-hidden />
      {label}
    </div>
  ) : null;
}

function AnswerBody({ text, status, notices, error, className = "" }) {
  return (
    <div className={`answer pane ${className}`}>
      {text ? <Markdown remarkPlugins={[remarkGfm]}>{text}</Markdown> : null}
      {!text && <StatusLine status={status} />}
      {notices?.map((n, i) => (
        <div key={i} className="notice">{n}</div>
      ))}
      {error && <div className="error">{error}</div>}
    </div>
  );
}

const EXPERT_STATE = { waiting: "Briefed", thinking: "Thinking", writing: "Writing", done: "Done", error: "Failed" };

function ExpertState({ status }) {
  const label = EXPERT_STATE[status] ?? status;
  if (status === "done") return <span className="expert-state"><Check size={16} strokeWidth={1.5} aria-hidden />{label}</span>;
  if (status === "error") return <span className="expert-state bad"><CircleAlert size={16} strokeWidth={1.5} aria-hidden />{label}</span>;
  return (
    <span className="expert-state working">
      {status !== "waiting" && <span className="live inline" aria-hidden />}
      {label}
    </span>
  );
}

function TeamMessage({ m }) {
  const done = m.panel.filter((p) => p.status === "done").length;
  return (
    <div className="msg assistant team">
      <div className="msg-from">
        <span className="avatar small avatar-team"><Users size={12} strokeWidth={1.5} aria-hidden /></span>
        {ORCH.firstName} and the team
        {m.panel.length > 0 && <span className="msg-meta mono">{done}/{m.panel.length} experts</span>}
      </div>
      {m.approach && <p className="approach">{m.approach}</p>}
      {m.panel.length > 0 && (
        <div className="panel pane">
          {m.panel.map((p) => {
            const a = AGENTS[p.agent];
            return (
              <details key={p.agent} className={`expert ${p.status}`}>
                <summary>
                  <ChevronRight className="chev" size={16} strokeWidth={1.5} aria-hidden />
                  <Avatar agent={a} size="small" />
                  <span className="expert-name">{a.firstName}</span>
                  <span className="expert-role">{a.title}</span>
                  <ExpertState status={p.status} />
                </summary>
                <div className="expert-body">
                  <p className="brief">
                    <span className="brief-label">Brief from {ORCH.firstName}</span>
                    {p.brief}
                  </p>
                  <AnswerBody text={p.text} status={p.status} notices={p.notices} error={p.error} className="flat" />
                </div>
              </details>
            );
          })}
        </div>
      )}
      {(m.final || m.status === "combining" || m.status === "planning" || m.error) && (
        <div className="final">
          {m.final && <div className="final-label">Combined answer</div>}
          <AnswerBody text={m.final} status={m.status} notices={m.notices} error={m.error} className="final-answer" />
        </div>
      )}
      {m.status === "consulting" && <StatusLine status="consulting" />}
    </div>
  );
}

function Composer({ selected, busy, onSend, draft }) {
  const [text, setText] = useState("");
  const ref = useRef(null);
  const name = selected === TEAM ? "the whole team" : AGENTS[selected].firstName;
  const submit = () => {
    if (!text.trim() || busy) return;
    onSend(text.trim());
    setText("");
  };
  useEffect(() => {
    ref.current?.focus();
  }, []);
  useEffect(() => {
    if (!draft) return;
    setText(draft.text);
    ref.current?.focus();
  }, [draft]);
  return (
    <div className="composer-wrap">
      <div className="composer pane">
        <div className="composer-row">
          <textarea
            ref={ref}
            rows={2}
            value={text}
            placeholder={`Ask ${name}`}
            onChange={(e) => setText(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey) {
                e.preventDefault();
                submit();
              }
            }}
          />
          <button className="send" onClick={submit} disabled={busy || !text.trim()} aria-label={busy ? "Working" : "Send"}>
            {busy ? <span className="spinner on-btn" aria-hidden /> : <ArrowUp size={18} strokeWidth={1.75} aria-hidden />}
          </button>
        </div>
        <p className="disclaimer">
          <span className="keys"><kbd>Enter</kbd> to send · <kbd>Shift</kbd> <kbd>Enter</kbd> for a new line</span>
          <span>Advisory drafts, not medical or legal advice. Licensed professionals sign off before launch.</span>
        </p>
      </div>
    </div>
  );
}

function PasscodeDialog({ onClose }) {
  const [value, setValue] = useState(getPasscode());
  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="pass-title">
      <form
        className="modal pane"
        onSubmit={(e) => {
          e.preventDefault();
          setPasscode(value);
          onClose();
        }}
      >
        <h2 id="pass-title">Passcode needed</h2>
        <p>This site is protected. Enter the passcode set in Netlify (APP_PASSCODE), then send your question again.</p>
        <input type="password" value={value} onChange={(e) => setValue(e.target.value)} autoFocus aria-label="Passcode" />
        <div className="modal-actions">
          <button type="button" className="ghost" onClick={onClose}>Cancel</button>
          <button type="submit" className="primary">Save</button>
        </div>
      </form>
    </div>
  );
}
