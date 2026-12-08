import { useEffect, useRef, useState } from "react";
import Markdown from "react-markdown";
import remarkGfm from "remark-gfm";
import data from "./generated/agents.json";
import { askAgent, planTeam, synthesizeTeam, PasscodeError, getPasscode, setPasscode } from "./api.js";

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
      <Sidebar selected={selected} onPick={pick} filter={filter} setFilter={setFilter} busy={busy} />
      <main className="main">
        <ChatHeader selected={selected} onMenu={() => setMenuOpen((o) => !o)} onClear={clearChat} canClear={chat.length > 0 && !busy[selected]} />
        <Conversation selected={selected} chat={chat} />
        <Composer key={selected} selected={selected} busy={!!busy[selected]} onSend={send} />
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

function ModelBadge({ model }) {
  return (
    <span className={`badge badge-${model}`} title={MODEL_INFO[model]}>
      {model}
    </span>
  );
}

function Sidebar({ selected, onPick, filter, setFilter, busy }) {
  const q = filter.trim().toLowerCase();
  const visible = data.agents.filter(
    (a) => a.name !== "orchestrator" && (!q || [a.firstName, a.title, a.name, a.voice, a.group].join(" ").toLowerCase().includes(q)),
  );
  return (
    <aside className="sidebar">
      <div className="brand">
        <span className="brand-mark" aria-hidden />
        <div>
          <div className="brand-name">Robs Health Experts</div>
          <div className="brand-sub">{data.agents.length} advisers</div>
        </div>
      </div>

      <button className={`team-card ${selected === TEAM ? "active" : ""}`} onClick={() => onPick(TEAM)}>
        <span className="avatar avatar-team">{initials(ORCH)}</span>
        <span className="team-text">
          <strong>Ask the whole team</strong>
          <span>{ORCH.firstName} picks the experts and combines their answers</span>
        </span>
        {busy[TEAM] && <span className="dot" aria-label="working" />}
      </button>

      <input className="search" placeholder="Find an expert…" value={filter} onChange={(e) => setFilter(e.target.value)} />

      <nav className="roster">
        {data.groups.map((g) => {
          const items = visible.filter((a) => a.group === g);
          if (!items.length) return null;
          return (
            <section key={g}>
              <h3>{g}</h3>
              {items.map((a) => (
                <button key={a.name} className={`agent-card ${selected === a.name ? "active" : ""}`} onClick={() => onPick(a.name)} title={`${a.voice}\n\n${a.workingStyle}`}>
                  <span className={`avatar g-${data.groups.indexOf(a.group)}`}>{initials(a)}</span>
                  <span className="agent-text">
                    <span className="agent-line">
                      <strong>{a.firstName}</strong>
                      <ModelBadge model={a.model} />
                    </span>
                    <span className="agent-role">{a.title}</span>
                    <span className="agent-voice">{a.voice}</span>
                  </span>
                  {busy[a.name] && <span className="dot" aria-label="working" />}
                </button>
              ))}
            </section>
          );
        })}
      </nav>
    </aside>
  );
}

function ChatHeader({ selected, onMenu, onClear, canClear }) {
  const a = selected === TEAM ? ORCH : AGENTS[selected];
  return (
    <header className="chat-header">
      <button className="menu-btn" onClick={onMenu} aria-label="Show experts">
        ☰
      </button>
      <span className={`avatar big ${selected === TEAM ? "avatar-team" : `g-${data.groups.indexOf(a.group)}`}`}>{initials(a)}</span>
      <div className="who">
        <div className="who-line">
          <h1>{selected === TEAM ? "The whole team" : a.firstName}</h1>
          <span className="who-role">{selected === TEAM ? `chaired by ${a.firstName}, ${a.title}` : `${a.title} · ${a.name}`}</span>
          <ModelBadge model={a.model} />
        </div>
        <p className="who-detail">
          {selected === TEAM ? (
            <>{a.firstName} picks the right experts for your question, sends each a brief, and they answer in parallel. {a.firstName} then combines their answers into one.</>
          ) : (
            <>
              <em>{a.voice}</em> {a.workingStyle}
            </>
          )}
        </p>
        {selected !== TEAM && (
          <p className="who-knowledge">
            Knowledge folder: {a.knowledgeDocs.length ? `${a.knowledgeDocs.length} document(s) loaded` : "no documents yet"}
            {a.knowledgeOther.length > 0 && ` · ${a.knowledgeOther.length} file(s) not loaded in the web app (${a.knowledgeOther.map((p) => p.split("/").pop()).join(", ")})`}
          </p>
        )}
      </div>
      <button className="ghost" onClick={onClear} disabled={!canClear}>
        New chat
      </button>
    </header>
  );
}

function Conversation({ selected, chat }) {
  const end = useRef(null);
  useEffect(() => {
    end.current?.scrollIntoView({ block: "end" });
  }, [chat]);
  const a = selected === TEAM ? ORCH : AGENTS[selected];

  if (!chat.length) {
    return (
      <div className="conversation empty">
        <div className="empty-card">
          <h2>{selected === TEAM ? "Ask the whole team anything" : `Ask ${a.firstName} a question`}</h2>
          <p>{selected === TEAM ? "Good for questions that cross disciplines, like a feature that touches health, product and legal." : a.description}</p>
          <ul className="examples">
            {(selected === TEAM ? TEAM_EXAMPLES : [`What should I know first about ${a.title.toLowerCase()} questions for this product?`, "What are the biggest risks in your area right now?"]).map((ex) => (
              <li key={ex}>{ex}</li>
            ))}
          </ul>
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
            <div className="msg-from">{a.firstName}</div>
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
  const label = { waiting: "Waiting…", thinking: "Thinking…", planning: "Choosing the experts…", consulting: "Experts are working…", combining: "Combining the answers…" }[status];
  return label ? <div className="status"><span className="spinner" aria-hidden />{label}</div> : null;
}

function AnswerBody({ text, status, notices, error }) {
  return (
    <div className="answer">
      {text ? <Markdown remarkPlugins={[remarkGfm]}>{text}</Markdown> : null}
      {!text && <StatusLine status={status} />}
      {notices?.map((n, i) => (
        <div key={i} className="notice">{n}</div>
      ))}
      {error && <div className="error">{error}</div>}
    </div>
  );
}

function TeamMessage({ m }) {
  return (
    <div className="msg assistant team">
      <div className="msg-from">{ORCH.firstName} and the team</div>
      {m.approach && <p className="approach">{m.approach}</p>}
      {m.panel.length > 0 && (
        <div className="panel">
          {m.panel.map((p) => {
            const a = AGENTS[p.agent];
            return (
              <details key={p.agent} className={`expert ${p.status}`}>
                <summary>
                  <span className={`avatar small g-${data.groups.indexOf(a.group)}`}>{initials(a)}</span>
                  <span className="expert-name">{a.firstName}</span>
                  <span className="expert-role">{a.title}</span>
                  <span className="expert-state">{{ waiting: "briefed", thinking: "thinking", writing: "writing", done: "done", error: "failed" }[p.status] ?? p.status}</span>
                </summary>
                <div className="brief">
                  <strong>Brief from {ORCH.firstName}:</strong> {p.brief}
                </div>
                <AnswerBody text={p.text} status={p.status} notices={p.notices} error={p.error} />
              </details>
            );
          })}
        </div>
      )}
      {(m.final || m.status === "combining" || m.status === "planning" || m.error) && (
        <div className="final">
          <AnswerBody text={m.final} status={m.status} notices={m.notices} error={m.error} />
        </div>
      )}
      {m.status === "consulting" && <StatusLine status="consulting" />}
    </div>
  );
}

function Composer({ selected, busy, onSend }) {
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
  return (
    <div className="composer">
      <textarea
        ref={ref}
        rows={2}
        value={text}
        placeholder={`Ask ${name}…  (Enter to send, Shift+Enter for a new line)`}
        onChange={(e) => setText(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Enter" && !e.shiftKey) {
            e.preventDefault();
            submit();
          }
        }}
      />
      <button className="send" onClick={submit} disabled={busy || !text.trim()}>
        {busy ? "Working…" : "Send"}
      </button>
      <p className="disclaimer">Advisory drafts for the founding team, not medical or legal advice. Licensed professionals sign off before launch.</p>
    </div>
  );
}

function PasscodeDialog({ onClose }) {
  const [value, setValue] = useState(getPasscode());
  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true">
      <form
        className="modal"
        onSubmit={(e) => {
          e.preventDefault();
          setPasscode(value);
          onClose();
        }}
      >
        <h2>Passcode needed</h2>
        <p>This site is protected. Enter the passcode set in Netlify (APP_PASSCODE), then send your question again.</p>
        <input type="password" value={value} onChange={(e) => setValue(e.target.value)} autoFocus />
        <div className="modal-actions">
          <button type="button" className="ghost" onClick={onClose}>Cancel</button>
          <button type="submit" className="send">Save</button>
        </div>
      </form>
    </div>
  );
}
