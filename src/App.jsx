import React, { useEffect, useMemo, useState } from "react";
import { records, roles } from "./data.js";
import { DOMAIN_MODULE_COUNT, summarizeWorkspace } from "./domain/index.js";

const NAV = [
  ["Overview", "home", "Command center"],
  ["Operations", "activity", "Live work"],
  ["Analytics", "chart", "Security insights"],
  ["Alerts", "alert", "Detection queue"],
  ["Projects", "briefcase", "Programs"],
  ["Reports", "report", "Generated reports"],
  ["Team", "users", "People & roles"],
  ["Settings", "settings", "Workspace setup"],
];
const USERS = { Administrator: "admin@local", "Security Analyst": "operator@local", "Incident Responder": "engineer@local", Auditor: "auditor@local", Manager: "manager@local" };
const PASS = { Administrator: "admin123", "Security Analyst": "operator123", "Incident Responder": "engineer123", Auditor: "auditor123", Manager: "manager123" };
const DOMAIN_MODULE_COUNT = 180;

function Icon({ name, size = 18, strokeWidth = 1.9 }) {
  const paths = {
    home: <><path d="M3 10.8 12 3l9 7.8"/><path d="M5.5 9.5V21h13V9.5"/><path d="M9.5 21v-6h5v6"/></>,
    activity: <><path d="M3 12h4l2.2-6 4.1 12 2.2-6H21"/></>,
    chart: <><path d="M4 19V5"/><path d="M4 19h17"/><path d="m7 15 3-4 3 2 5-7"/></>,
    alert: <><path d="M12 3 22 20H2L12 3Z"/><path d="M12 9v5"/><path d="M12 17h.01"/></>,
    briefcase: <><rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8 7V5h8v2M3 12h18M10 12v2h4v-2"/></>,
    report: <><path d="M6 3h9l4 4v14H6z"/><path d="M15 3v5h4M9 12h6M9 16h6"/></>,
    users: <><circle cx="9" cy="8" r="3"/><path d="M3 20c.5-3.2 2.5-5 6-5s5.5 1.8 6 5"/><circle cx="17" cy="9" r="2.5"/><path d="M15.5 15.5c2.7-.1 4.5 1.3 5 3.5"/></>,
    settings: <><circle cx="12" cy="12" r="3"/><path d="m19.4 15 .1.1 1.3 1.3-2.4 2.4-1.3-1.3-.1-.1a7.7 7.7 0 0 1-2 .8V20h-3.4v-1.8a7.7 7.7 0 0 1-2-.8l-.1.1-1.3 1.3-2.4-2.4L7.1 15l.1-.1a7.7 7.7 0 0 1-.8-2H4.6V9.5h1.8a7.7 7.7 0 0 1 .8-2l-.1-.1-1.3-1.3 2.4-2.4 1.3 1.3.1.1a7.7 7.7 0 0 1 2-.8V2.5h3.4v1.8a7.7 7.7 0 0 1 2 .8l.1-.1 1.3-1.3 2.4 2.4-1.3 1.3-.1.1a7.7 7.7 0 0 1 .8 2h1.8V13h-1.8a7.7 7.7 0 0 1-.8 2Z"/></>,
    menu: <><path d="M4 7h16M4 12h16M4 17h16"/></>,
    sun: <><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></>,
    moon: <><path d="M20.5 14.6A8.5 8.5 0 0 1 9.4 3.5 8.5 8.5 0 1 0 20.5 14.6Z"/></>,
    refresh: <><path d="M20 11a8 8 0 0 0-14.5-4L4 9"/><path d="M4 4v5h5"/><path d="M4 13a8 8 0 0 0 14.5 4L20 15"/><path d="M20 20v-5h-5"/></>,
    plus: <><path d="M12 5v14M5 12h14"/></>,
    arrow: <><path d="M5 12h14M13 6l6 6-6 6"/></>,
    check: <path d="m5 12 4 4L19 6"/>,
    mail: <><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m4 7 8 6 8-6"/></>,
    user: <><circle cx="12" cy="8" r="3.5"/><path d="M5 21c.7-4 3-6 7-6s6.3 2 7 6"/></>,
    play: <path d="m9 6 9 6-9 6V6Z"/>,
    close: <><path d="m6 6 12 12M18 6 6 18"/></>,
    search: <><circle cx="10.8" cy="10.8" r="6.8"/><path d="m16 16 5 5"/></>,
    chevron: <path d="m7 10 5 5 5-5"/>,
    logout: <><path d="M10 6H5v12h5"/><path d="M13 8l4 4-4 4"/><path d="M9 12h8"/></>,
    download: <><path d="M12 3v12"/><path d="m7 10 5 5 5-5"/><path d="M4 20h16"/></>,
    send: <><path d="m3 4 18 8-18 8 4-8-4-8Z"/><path d="M7 12h14"/></>,
    bell: <><path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9"/><path d="M10 21h4"/></>,
  };
  return <svg className="ui-icon" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths[name] || paths.activity}</svg>;
}

function Login({ onLogin }) {
  const [role, setRole] = useState(roles[0]);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const pick = (r) => { setRole(r); setEmail(""); setPassword(""); setError(""); };
  const submit = (e) => {
    e.preventDefault();
    if (email !== USERS[role] || password !== PASS[role]) return setError("Invalid credentials for selected role");
    const session = { role, email };
    localStorage.setItem(SESSION_KEY, JSON.stringify(session));
    onLogin(session);
  };
  return <div className="login"><div className="loginbox">
    <div className="hero"><div className="brand"><span className="mark">S</span>SENTINEL</div><span className="eyebrow">SECURITY OPERATIONS</span><h1>Security Operations Platform</h1><p>Role-based security operations workspace with responsive workflows, synthetic records and fast local interactions.</p><div className="hero-points"><span>✓ Live workspace</span><span>✓ Role-aware access</span><span>✓ Local synthetic data</span></div></div>
    <div className="formbox"><h2>Sign in</h2><p className="muted">Select your workspace.</p><div className="roles">{roles.map(r => <button type="button" key={r} className={role === r ? "sel" : ""} onClick={() => pick(r)}>{r}</button>)}</div><form className="form" onSubmit={submit}><label>Email<input value={email} onChange={e => setEmail(e.target.value.trim())} type="email" placeholder="name@workspace.local" autoComplete="username" required /></label><label>Password<input value={password} onChange={e => setPassword(e.target.value)} type="password" placeholder="Enter your password" autoComplete="current-password" required /></label>{error && <span className="badge bad">{error}</span>}<button className="btn primary full" type="submit">Sign in securely →</button></form><p className="footer-note">Synthetic identities only. No sensitive information is required.</p></div>
  </div></div>;
}

const SESSION_KEY = "sentinel-security-ops:session";

function readStoredSession() {
  try {
    const value = JSON.parse(localStorage.getItem(SESSION_KEY) || "null");
    if (!value || typeof value !== "object") return null;
    if (!roles.includes(value.role)) return null;
    if (value.email !== USERS[value.role]) return null;
    return { role: value.role, email: value.email };
  } catch {
    return null;
  }
}

function readTheme() {
  try {
    const value = localStorage.getItem("sentinel-security-ops:theme");
    return value === "dark" ? "dark" : "light";
  } catch {
    return "light";
  }
}

function App() {
  const [session, setSession] = useState(readStoredSession);
  const [page, setPage] = useState("Overview");
  const [q, setQ] = useState("");
  const [theme, setTheme] = useState(readTheme);
  const [toast, setToast] = useState("");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [modal, setModal] = useState(null);
  const [items, setItems] = useState(records);
  const [lastRefresh, setLastRefresh] = useState("Just now");
  const notificationKey = (email) => `sentinel-security-ops:notifications:${email || "guest"}`;
  const loadNotifications = (email) => { try { const value = JSON.parse(localStorage.getItem(notificationKey(email))); return Array.isArray(value) ? value : []; } catch { return []; } };
  const [notifications, setNotifications] = useState(() => loadNotifications(session?.email));
  const [notificationsOpen, setNotificationsOpen] = useState(false);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem("sentinel-security-ops:theme", theme);
  }, [theme]);

  const filtered = useMemo(() => items.filter(r => !q || JSON.stringify(r).toLowerCase().includes(q.toLowerCase())), [items, q]);
  const act = (message) => { setToast(message); window.clearTimeout(window.__sentinelToast); window.__sentinelToast = window.setTimeout(() => setToast(""), 1800); };
  const navigate = (next) => { setPage(next); setMobileOpen(false); setQ(""); window.scrollTo({ top: 0, behavior: "smooth" }); };
  useEffect(() => {
    if (!session?.email) { setNotifications([]); return; }
    setNotifications(loadNotifications(session.email));
    setNotificationsOpen(false);
  }, [session?.email]);

  useEffect(() => {
    if (!session?.email) return;
    const sync = () => setNotifications(loadNotifications(session.email));
    const onStorage = (event) => { if (event.key === notificationKey(session.email)) sync(); };
    window.addEventListener("storage", onStorage);
    const timer = window.setInterval(sync, 1000);
    return () => { window.removeEventListener("storage", onStorage); window.clearInterval(timer); };
  }, [session?.email]);

  const logout = () => { try { localStorage.removeItem(SESSION_KEY); } catch {} setNotifications([]); setNotificationsOpen(false); setSession(null); };
  const toggleTheme = () => setTheme(t => t === "dark" ? "light" : "dark");
  const toggleMenu = () => {
    if (window.matchMedia("(max-width: 700px)").matches) {
      setMobileOpen(v => !v);
      return;
    }
    setSidebarCollapsed(v => !v);
  };
  const addNotificationFor = (recipientEmail, notification) => {
    const next = { id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`, read: false, createdAt: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }), ...notification };
    const key = notificationKey(recipientEmail);
    let current = [];
    try { current = JSON.parse(localStorage.getItem(key)) || []; } catch { current = []; }
    const updated = [next, ...current].slice(0, 30);
    localStorage.setItem(key, JSON.stringify(updated));
    if (recipientEmail === session?.email) setNotifications(updated);
  };
  const sendTeamMessage = ({ to, toEmail, text }) => {
    addNotificationFor(toEmail, { type: "message", title: `New message from ${session.role}`, from: session.role, fromEmail: session.email, to, toEmail, text });
    setModal(null);
    act(`Message sent to ${to}`);
  };
  const markNotificationsRead = () => {
    const updated = notifications.map(n => ({ ...n, read: true }));
    setNotifications(updated);
    localStorage.setItem(notificationKey(session?.email), JSON.stringify(updated));
  };
  const refresh = () => { setLastRefresh("Just now"); act("Workspace refreshed"); };
  const openRecord = (record) => setModal({ type: "record", record });
  const openAction = (title, body, actions = [], extra = {}) => setModal({ type: "action", title, body, actions, ...extra });
  const updateRecord = (id, patch) => setItems(current => current.map(r => r.id === id ? { ...r, ...patch } : r));
  const handleRecordAction = (record, action) => {
    if (action === "assign") { setModal({ type: "assign", record }); return; }
    if (action === "review") { updateRecord(record.id, { status: "Healthy", reviewed: true }); setModal(null); act(`${record.name} marked reviewed`); navigate("Alerts"); return; }
    if (action === "workflow") { updateRecord(record.id, { status: "Monitoring", workflow: "In progress" }); setModal(null); act(`${record.name} workflow started`); navigate("Operations"); return; }
  };
  const assignRecord = (record, owner) => { updateRecord(record.id, { owner, assigned: true }); setModal(null); act(`${record.name} assigned to ${owner}`); navigate("Operations"); };
  const createRecord = () => setModal({ type: "create" });
  const saveRecord = (draft) => {
    const next = { ...draft, id: Date.now(), score: Number(draft.score) || 0 };
    setItems(current => [next, ...current]);
    setModal(null);
    act(`${next.name} created successfully`);
  };
  const exportData = () => {
    const header = "id,name,status,score,owner";
    const csv = [header, ...filtered.map(r => [r.id, r.name, r.status, r.score, r.owner].map(v => `"${String(v).replaceAll('"', '""')}"`).join(","))].join("\n");
    const url = URL.createObjectURL(new Blob([csv], { type: "text/csv;charset=utf-8" }));
    const a = document.createElement("a"); a.href = url; a.download = `sentinel-${page.toLowerCase()}-${Date.now()}.csv`; a.click(); URL.revokeObjectURL(url); act("Export downloaded");
  };

  if (!session) return <Login onLogin={setSession} />;
  const summary = summarizeWorkspace(filtered);
  const stats = [summary.total, summary.healthy, summary.averageScore, DOMAIN_MODULE_COUNT];
  const meta = NAV.find(n => n[0] === page);

  return <div className="app">
    <aside className={`side ${mobileOpen ? "mobile-open" : ""} ${sidebarCollapsed ? "collapsed" : ""}`}><div className="brand"><span className="mark">S</span><span className="brand-text">SENTINEL</span></div><div className="workspace-label">Workspace</div><nav className="nav" aria-label="Workspace navigation">{NAV.map(([name, icon, desc]) => <button title={name} className={page === name ? "active" : ""} key={name} onClick={() => navigate(name)}><span className="nav-icon"><Icon name={icon} /></span><span><strong>{name}</strong><small>{desc}</small></span></button>)}</nav><div className="side-bottom"><button className="session-card" onClick={() => setModal({type:"profile", session})} title="Open signed-in profile"><span className="avatar small">{session.role[0]}</span><span><strong>{session.role}</strong><small>{session.email}</small></span></button><button className="signout" onClick={logout}><Icon name="logout" size={15} /> <span>Sign out</span></button></div></aside>
    {mobileOpen && <button className="scrim" aria-label="Close menu" onClick={() => setMobileOpen(false)} />}
    <main className="main"><header className="top"><button className="icon mobile" aria-label="Toggle navigation menu" title="Toggle navigation menu" onClick={toggleMenu}><Icon name="menu" /></button><div className="title"><span>{page}</span><small>/ {session.role}</small></div><div className="search"><Icon name="search" size={16} /><input value={q} onChange={e => setQ(e.target.value)} placeholder="Search workspace" /></div><div className="notification-wrap"><button className="icon notification-button" aria-label="Open notifications" title="Notifications" onClick={() => setNotificationsOpen(v => !v)}><Icon name="bell" />{notifications.some(n => !n.read) && <span className="notification-dot" />}</button>{notificationsOpen && <div className="notification-panel"><div className="notification-head"><div><strong>Notifications</strong><small>{notifications.filter(n => !n.read).length} unread · {notifications.length} recent</small></div><button onClick={() => { setNotifications([]); localStorage.setItem(notificationKey(session?.email), "[]"); }}>Clear</button></div>{notifications.length === 0 ? <div className="notification-empty">No new notifications</div> : <div className="notification-list">{notifications.map(n => <button className={`notification-item ${n.read ? "read" : "unread"}`} key={n.id} onClick={() => { const updated = notifications.map(item => item.id === n.id ? { ...item, read: true } : item); setNotifications(updated); localStorage.setItem(notificationKey(session?.email), JSON.stringify(updated)); setNotificationsOpen(false); if (n.type === "message") navigate("Team"); }}><span className="notification-icon"><Icon name="mail" size={15} /></span><span><strong>{n.title}</strong><small><b>From:</b> {n.from} &nbsp; <b>To:</b> {n.to}</small><em>{n.text}</em><time>{n.createdAt}</time></span></button>)}</div>}</div>}</div><button className="icon theme-toggle" aria-label="Toggle theme" onClick={toggleTheme}><Icon name={theme === "dark" ? "sun" : "moon"} /></button><button className="profile-trigger" aria-label="Open signed-in profile" title="Signed-in profile" onClick={() => setModal({type:"profile", session})}><span className="avatar">{session.role[0]}</span><span className="profile-caret"><Icon name="chevron" size={14} /></span></button></header>
      <section className={`content page-${page.toLowerCase()}`}><div className="head"><div><span className="eyebrow">{meta?.[2]}</span><h1>{page === "Overview" ? "SENTINEL Command Center" : page}</h1><p>{pageDescription(page)}</p></div><div className="actions"><button className="btn" onClick={refresh}><Icon name="refresh" size={15} /> Refresh</button><button className="btn primary" onClick={createRecord}><Icon name="plus" size={15} /> Create</button></div></div>
        <PageContent page={page} data={filtered} stats={stats} session={session} onSendMessage={sendTeamMessage} act={act} openRecord={openRecord} createRecord={createRecord} exportData={exportData} lastRefresh={lastRefresh} navigate={navigate} openAction={openAction} handleRecordAction={handleRecordAction} updateRecord={updateRecord} />
      </section>
    </main>
    {modal?.type === "record" && <RecordModal record={modal.record} onClose={() => setModal(null)} onAction={(a) => handleRecordAction(modal.record, a)} />}
    {modal?.type === "assign" && <AssignModal record={modal.record} onClose={() => setModal(null)} onAssign={assignRecord} />}
    {modal?.type === "create" && <CreateModal onClose={() => setModal(null)} onSave={saveRecord} />}
    {modal?.type === "profile" && <ProfileModal session={modal.session} onClose={() => setModal(null)} onNavigate={(p) => { setModal(null); navigate(p); }} onLogout={logout} />}
    {modal?.type === "action" && <ActionModal {...modal} onClose={() => setModal(null)} onSendMessage={sendTeamMessage} onAction={(action) => { setModal(null); if (action?.onClick) action.onClick(); else act(action?.message || "Action completed"); }} />}
    {toast && <div className="toast">✓ {toast}</div>}
  </div>;
}

function pageDescription(page) {
  const text = { Overview: "A fast operational snapshot of your security workspace.", Operations: "Coordinate active investigations, incidents and response work.", Analytics: "Inspect risk, health and activity trends across the workspace.", Alerts: "Review detection signals and prioritize what needs attention.", Projects: "Track security programs, milestones and delivery status.", Reports: "Generate, review and export operational security reports.", Team: "Manage workspace participants, responsibilities and coverage.", Settings: "Configure workspace behavior and operational preferences." };
  return text[page];
}

function PageContent({ page, data, stats, session, onSendMessage, act, openRecord, createRecord, exportData, lastRefresh, navigate, openAction, handleRecordAction, updateRecord }) {
  if (page === "Overview") return <Overview data={data} stats={stats} openRecord={openRecord} createRecord={createRecord} act={act} navigate={navigate} lastRefresh={lastRefresh} />;
  if (page === "Operations") return <Operations data={data} openRecord={openRecord} createRecord={createRecord} act={act} updateRecord={updateRecord} navigate={navigate} />;
  if (page === "Analytics") return <Analytics data={data} />;
  if (page === "Alerts") return <Alerts data={data} openRecord={openRecord} act={act} handleRecordAction={handleRecordAction} updateRecord={updateRecord} />;
  if (page === "Projects") return <Projects data={data} act={act} openAction={openAction} navigate={navigate} />;
  if (page === "Reports") return <Reports data={data} exportData={exportData} act={act} openAction={openAction} />;
  if (page === "Team") return <Team session={session} act={act} openAction={openAction} navigate={navigate} onSendMessage={onSendMessage} />;
  return <Settings act={act} openAction={openAction} />;
}

function StatCard({ label, value, note, icon }) { return <div className="card stat-card"><div className="stat-top"><span className="stat-icon"><Icon name={icon} size={16} /></span><span className="label">{label}</span></div><div className="value">{value}</div><div className="muted">{note}</div></div>; }
function StatusBadge({ status }) { return <span className={`badge ${status === "Healthy" ? "good" : status === "Attention" ? "bad" : "warn"}`}>{status}</span>; }

function Overview({ data, stats, openRecord, createRecord, act, navigate, lastRefresh }) {
  return <><div className="grid">{[["Active objects", stats[0], "Across the current workspace", "briefcase"], ["Healthy", stats[1], "Within expected thresholds", "check"], ["Average score", stats[2], "Out of 100", "chart"], ["Modules", stats[3], "Security domain modules", "settings"]].map(x => <StatCard key={x[0]} label={x[0]} value={x[1]} note={x[2]} icon={x[3]} />)}</div>
    <div className="overview-grid"><div className="card table-card"><div className="card-head"><div><b>Operational activity</b><p className="muted">Recent records and actions</p></div><button className="link-btn" onClick={() => navigate("Operations")}>View all <Icon name="arrow" size={13} /></button></div><RecordTable data={data.slice(0, 10)} onView={openRecord} /></div><div className="card trend-card"><div className="card-head"><div><b>Performance trend</b><p className="muted">Current activity scores</p></div><span className="trend-live">● Live</span></div><div className="chart">{data.slice(0, 12).map(r => <div className="bar" key={r.id} style={{ height: `${Math.max(12, r.score * 1.65)}%` }} title={`${r.name}: ${r.score}`} />)}</div><div className="chart-labels"><span>Recent</span><span>Current</span></div></div></div>
    <div className="three"><div className="card quick-card"><span className="eyebrow">Response</span><h3>Start a workflow</h3><p className="muted">Create a new operational record and send it directly into the workspace.</p><button className="btn primary" onClick={createRecord}><Icon name="plus" size={15} /> New record</button></div><div className="card quick-card"><span className="eyebrow">Coverage</span><h3>Domain health</h3><div className="health-number">94%</div><div className="progress"><i style={{ width: "94%" }} /></div><p className="muted">All core modules responding normally.</p></div><div className="card quick-card"><span className="eyebrow">Workspace</span><h3>Quick actions</h3><div className="quick-links"><button onClick={() => navigate("Reports")}><Icon name="report" size={14} /> View reports</button><button onClick={() => navigate("Operations")}><Icon name="play" size={14} /> Start response</button><button onClick={() => act(`Last refreshed ${lastRefresh}`)}><Icon name="refresh" size={14} /> Refresh status</button></div></div></div></>;
}

function RecordTable({ data, onView }) { return <div className="table-wrap"><table className="table"><thead><tr><th>Object</th><th>Status</th><th>Score</th><th>Owner</th><th /></tr></thead><tbody>{data.length ? data.map(r => <tr key={r.id}><td><strong>{r.name}</strong><small>ID {r.id}</small></td><td><StatusBadge status={r.status} /></td><td><span className="score">{r.score}</span></td><td>{r.owner}</td><td><button className="btn compact" onClick={() => onView(r)}>Open <Icon name="arrow" size={12} /></button></td></tr>) : <tr><td colSpan="5" className="empty">No matching records.</td></tr>}</tbody></table></div>; }

function Operations({ data, openRecord, createRecord, act, updateRecord, navigate }) { return <><div className="operation-hero"><div><span className="eyebrow">LIVE QUEUE</span><h2>Response operations</h2><p>Move work from detection to resolution without leaving the workspace.</p></div><button className="btn primary" onClick={createRecord}><Icon name="plus" size={15} /> Create operation</button></div><div className="kanban">{[["Attention", "Needs action"], ["Monitoring", "In progress"], ["Healthy", "Resolved / stable"]].map(([status, label]) => <div className="lane" key={status}><div className="lane-head"><span><b>{label}</b><small>{status}</small></span><strong>{data.filter(r => r.status === status).length}</strong></div>{data.filter(r => r.status === status).slice(0, 5).map(r => <button className="work-card" key={r.id} onClick={() => openRecord(r)}><div><b>{r.name}</b><span>{r.owner}</span></div><StatusBadge status={r.status} /><div className="mini-progress"><i style={{ width: `${r.score}%` }} /></div></button>)}{!data.filter(r => r.status === status).length && <div className="empty-box">Nothing here</div>}</div>)}</div><div className="card table-card"><div className="card-head"><div><b>All active operations</b><p className="muted">Open any item for full details.</p></div><button className="btn" onClick={() => { const first = data.find(r => r.status !== "Healthy"); if (first) { updateRecord(first.id, { status: "Monitoring", workflow: "In progress" }); act(`${first.name} moved to active response`); } else act("No unresolved operations found"); }}>Sync now</button></div><RecordTable data={data.slice(0, 16)} onView={openRecord} /></div></>; }

function Analytics({ data }) { const avg = Math.round(data.reduce((a, r) => a + r.score, 0) / Math.max(1, data.length)); const buckets = [data.filter(r => r.score < 25).length, data.filter(r => r.score >= 25 && r.score < 50).length, data.filter(r => r.score >= 50 && r.score < 75).length, data.filter(r => r.score >= 75).length]; return <><div className="grid">{[["Risk index", avg, "Current workspace average", "chart"], ["Healthy rate", `${Math.round(data.filter(r => r.status === "Healthy").length / Math.max(1, data.length) * 100)}%`, "Stable records", "check"], ["High-score objects", buckets[3], "Score ≥ 75", "activity"], ["Tracked objects", data.length, "Search-aware total", "briefcase"]].map(x => <StatCard key={x[0]} label={x[0]} value={x[1]} note={x[2]} icon={x[3]} />)}</div><div className="analytics-grid"><div className="card"><div className="card-head"><div><b>Score distribution</b><p className="muted">Objects grouped by operational score</p></div></div><div className="distribution">{buckets.map((n, i) => <div className="dist-row" key={i}><span>{["0–24", "25–49", "50–74", "75–100"][i]}</span><div><i style={{ width: `${Math.max(4, n / Math.max(1, Math.max(...buckets)) * 100)}%` }} /></div><strong>{n}</strong></div>)}</div></div><div className="card insight-card"><span className="eyebrow">INSIGHT</span><h3>{avg >= 70 ? "Strong operational posture" : "Focus on risk reduction"}</h3><p className="muted">Use the Operations and Alerts views to prioritize records requiring attention. All calculations are local and update instantly as the search changes.</p><div className="insight-stat"><span>Healthy</span><b>{data.filter(r => r.status === "Healthy").length}</b></div><div className="insight-stat"><span>Attention</span><b>{data.filter(r => r.status === "Attention").length}</b></div></div></div></>; }

function Alerts({ data, openRecord, act, handleRecordAction, updateRecord }) { const alerts = data.filter(r => r.status !== "Healthy" && !r.reviewed).slice(0, 12); const markAll = () => { const ids = alerts.map(r => r.id); if (!ids.length) return act("No open alerts to review"); ids.forEach(id => updateRecord(id, { status: "Healthy", reviewed: true })); act(`${ids.length} alerts marked reviewed`); }; return <><div className="alert-summary"><div><span className="eyebrow">DETECTION QUEUE</span><h2>{alerts.length} alerts need review</h2><p>Prioritized from current synthetic workspace records.</p></div><button className="btn" onClick={markAll}><Icon name="check" size={15} /> Mark reviewed</button></div><div className="alert-grid">{alerts.map((r, i) => <div className={`alert-card ${r.status === "Attention" ? "critical" : "watch"}`} key={r.id}><div className="alert-top"><span className="alert-symbol"><Icon name="alert" size={16} /></span><StatusBadge status={r.status} /></div><h3>{r.name}</h3><p className="muted">Detection event assigned to <b>{r.owner}</b>.</p><div className="alert-meta"><span>Score <b>{r.score}</b></span><span>#{String(i + 1).padStart(2, "0")}</span></div><div className="alert-actions"><button className="btn" onClick={() => openRecord(r)}>View alert</button><button className="btn primary" onClick={() => handleRecordAction(r, "review")}>Mark reviewed</button></div></div>)}</div>{!alerts.length && <div className="card empty">No open alerts match your search.</div>}</>; }

function Projects({ data, act, openAction, navigate }) { const projects = [["Zero Trust rollout", "82%", "4 milestones remaining"], ["Endpoint hardening", "67%", "8 assets in scope"], ["Incident readiness", "91%", "2 actions open"], ["Cloud posture", "54%", "12 findings mapped"]]; return <><div className="project-banner"><div><span className="eyebrow">PROGRAM PORTFOLIO</span><h2>Security initiatives</h2><p>Keep strategic work visible while operational queues stay focused.</p></div><button className="btn primary" onClick={() => openAction("New project", "Create a project workspace for tracking milestones and ownership.", [{label:"Create project", primary:true, onClick: () => { act("Project workspace created"); navigate("Operations"); }}])}><Icon name="plus" size={15} /> New project</button></div><div className="project-grid">{projects.map((p, i) => <div className="project-card" key={p[0]}><div className="project-icon">{["ZT", "EH", "IR", "CP"][i]}</div><span className="muted">Project {String(i + 1).padStart(2, "0")}</span><h3>{p[0]}</h3><p className="muted">{p[2]}</p><div className="project-progress"><i style={{ width: p[1] }} /></div><div className="project-foot"><b>{p[1]}</b><button className="link-btn" onClick={() => openAction(p[0], `${p[0]} is ${p[1]} complete with ${p[2]}. Review milestones, owners and current delivery status here.`, [{label:"Start workflow", primary:true, onClick: () => { act(`${p[0]} workflow started`); navigate("Operations"); }}])}>Open <Icon name="arrow" size={13} /></button></div></div>)}</div><div className="card project-table"><div className="card-head"><div><b>Project-linked objects</b><p className="muted">Operational records currently in scope.</p></div></div><RecordTable data={data.slice(0, 8)} onView={(r) => openAction(r.name, `This record is linked to the project portfolio. Status: ${r.status}. Score: ${r.score}/100. Owner: ${r.owner}.`, [{label:"Open record", primary:true, onClick: () => navigate("Operations")}])} /></div></>; }

function Reports({ data, exportData, act, openAction }) { const reports = [["Executive security posture", "Weekly", "Ready"], ["Incident response summary", "Daily", "Ready"], ["Risk register", "On demand", "Draft"], ["Compliance evidence pack", "Monthly", "Ready"]]; return <><div className="report-hero"><div><span className="eyebrow">REPORT CENTER</span><h2>Evidence & reporting</h2><p>{data.length} objects available for the current report scope.</p></div><button className="btn primary" onClick={exportData}><Icon name="download" size={15} /> Export CSV</button></div><div className="report-grid">{reports.map(r => <div className="report-card" key={r[0]}><div className="report-icon"><Icon name="report" size={17} /></div><div className="report-copy"><h3>{r[0]}</h3><span className="muted">{r[1]} · {r[2]}</span></div><button className="btn" onClick={() => openAction(r[0], `Report details: ${r[1]} schedule · ${r[2]} status. This view contains the current ${data.length} objects in scope.`, [{label:"Generate now", primary:true, onClick: () => act(`${r[0]} generated successfully`)}, {label:"Export CSV", onClick: exportData}])}>Open <Icon name="arrow" size={12} /></button></div>)}</div><div className="card"><div className="card-head"><div><b>Report actions</b><p className="muted">Fast, local actions with no server wait.</p></div></div><div className="action-grid"><button className="action-tile" onClick={exportData}><b><Icon name="download" size={14} /> Export current view</b><span>Download CSV</span></button><button className="action-tile" onClick={() => openAction("Generate report", "Build a report from the currently filtered workspace data.", [{label:"Generate", primary:true, onClick: () => act("Report generated successfully")}])}><b><Icon name="report" size={14} /> Generate report</b><span>Build from current data</span></button><button className="action-tile" onClick={() => openAction("Report schedule", "Choose a recurring delivery schedule for the selected report.", [{label:"Save schedule", primary:true, onClick: () => act("Report schedule saved")}])}><b><Icon name="settings" size={14} /> Schedule</b><span>Configure recurring delivery</span></button></div></div></>; }

function Team({ session, act, openAction, navigate, onSendMessage }) { const people = [["Alex", "Security Analyst", "24 active items", "operator@local"], ["Jordan", "Incident Responder", "18 active items", "engineer@local"], ["Taylor", "Manager", "15 active items", "manager@local"], ["Morgan", "Auditor", "11 active items", "auditor@local"]]; return <><div className="team-banner"><div><span className="eyebrow">PEOPLE & COVERAGE</span><h2>Response team</h2><p>Clear ownership makes every operational queue actionable.</p></div><button className="btn primary" onClick={() => openAction("Invite team member", "Enter an email address and assign a workspace role to invite a new member.", [{label:"Send invite", primary:true, onClick: () => act("Invitation sent successfully")}])}><Icon name="plus" size={15} /> Invite member</button></div><div className="team-grid">{people.map((p) => <div className="person-card" key={p[0]}><div className="person-top"><span className="person-avatar">{p[0][0]}</span><span className="online">● Online</span></div><h3>{p[0]}</h3><b>{p[1]}</b><p className="muted">{p[2]}</p><div className="person-actions"><button className="btn" onClick={() => openAction(`${p[0]} — Profile`, `${p[0]} is a ${p[1]} with ${p[2]}. Current presence: Online.`, [{label:"Assign work", primary:true, onClick: () => { act(`Assignment created for ${p[0]}`); navigate("Operations"); }}])}><Icon name="user" size={14} /> Profile</button><button className="btn" onClick={() => openAction(`Message ${p[0]}`, `Send a workspace message to ${p[0]}.`, [{label:"Send message", primary:true}], { messageContext: { from: session.role, to: p[0], toEmail: p[3], onSend: onSendMessage } })}><Icon name="mail" size={14} /> Message</button></div></div>)}</div><ReceivedMessages session={session} /><div className="card coverage"><div className="card-head"><div><b>Coverage today</b><p className="muted">Current assignment balance</p></div><strong>87%</strong></div><div className="progress large"><i style={{ width: "87%" }} /></div></div></>; }

function ReceivedMessages({ session }) {
  const [messages, setMessages] = useState([]);
  const key = `sentinel-security-ops:notifications:${session?.email || "guest"}`;
  const load = () => { try { setMessages((JSON.parse(localStorage.getItem(key)) || []).filter(n => n.type === "message")); } catch { setMessages([]); } };
  useEffect(() => { load(); const onStorage = e => { if (e.key === key) load(); }; window.addEventListener("storage", onStorage); const timer = window.setInterval(load, 1000); return () => { window.removeEventListener("storage", onStorage); window.clearInterval(timer); }; }, [key]);
  return <div className="card received-messages"><div className="card-head"><div><b>Messages received</b><p className="muted">Messages delivered to {session.role}</p></div><span className="badge">{messages.length}</span></div>{messages.length === 0 ? <p className="muted empty-message">No messages received yet.</p> : <div className="received-list">{messages.slice(0, 8).map(m => <div className="received-item" key={m.id}><span className="notification-icon"><Icon name="mail" size={14} /></span><div><strong>{m.from}</strong><small><b>To:</b> {m.to} · {m.createdAt}</small><p>{m.text}</p></div></div>)}</div>}</div>;
}

function Settings({ act, openAction }) { const [saved, setSaved] = useState(false); const [section, setSection] = useState("General"); const [values, setValues] = useState({}); const sections = { General: ["Compact tables", "Live status", "Confirmation prompts"], Notifications: ["Email notifications", "Critical alerts", "Daily digest"], "Access control": ["Role-based access", "Session timeout", "Audit logging"], "Data & retention": ["Local retention", "Automatic cleanup", "Export permissions"] }; const toggle = (name) => setValues(v => ({ ...v, [name]: !v[name] })); const save = () => { setSaved(true); act(`${section} settings saved`); window.setTimeout(() => setSaved(false), 1500); }; return <><div className="settings-layout"><div className="card settings-nav">{Object.keys(sections).map(name => <button key={name} className={section === name ? "setting-active" : ""} onClick={() => setSection(name)}>{name}</button>)}</div><div className="card settings-form"><div className="card-head"><div><b>{section}</b><p className="muted">Configure {section.toLowerCase()} for this local workspace.</p></div></div>{sections[section].map((name, i) => <label className="setting-row" key={name}><span><b>{name}</b><small>{section === "General" ? ["Use tighter row spacing in operational lists.", "Show operational status indicators.", "Ask before destructive actions."][i] : `Enable ${name.toLowerCase()} for this workspace.`}</small></span><input type="checkbox" checked={values[name] ?? i < 2} onChange={() => toggle(name)} /></label>)}<div className="settings-actions"><button className="btn" onClick={() => openAction("Reset settings", `Reset ${section.toLowerCase()} to the demo defaults?`, [{label:"Reset", primary:true, onClick: () => { setValues(v => { const n={...v}; sections[section].forEach((x,i)=>n[x]=i<2); return n; }); act(`${section} settings reset`); }}])}>Reset</button><button className="btn primary" onClick={save}>{saved ? <><Icon name="check" size={14} /> Saved</> : "Save changes"}</button></div></div></div><div className="settings-note"><span>i</span><div><b>Active section: {section}</b><p>Use the tabs on the left to switch settings. Changes are local to this demo workspace and respond immediately.</p></div></div></>; }

function ProfileModal({ session, onClose, onNavigate, onLogout }) {
  const access = session.role === "Administrator" ? "Full workspace access" : session.role === "Manager" ? "Management and reporting access" : session.role === "Auditor" ? "Read and audit access" : "Operations workspace access";
  return <div className="modal-backdrop" onMouseDown={e => e.target === e.currentTarget && onClose()}><div className="modal profile-modal"><div className="modal-head"><div><span className="eyebrow">SIGNED-IN ACCOUNT</span><h2>Profile & session</h2></div><button className="close" aria-label="Close" onClick={onClose}><Icon name="close" size={17} /></button></div><div className="profile-identity"><span className="profile-large">{session.role[0]}</span><div><h3>{session.role}</h3><p>{session.email}</p><span className="badge good">Active session</span></div></div><div className="detail-grid"><div><span>Signed in as</span><strong>{session.email}</strong></div><div><span>Role</span><strong>{session.role}</strong></div><div><span>Access</span><strong>{access}</strong></div><div><span>Session</span><strong>Local workspace</strong></div></div><div className="profile-actions"><button className="btn" onClick={() => onNavigate("Team")}><Icon name="users" size={14}/> View team</button><button className="btn" onClick={() => onNavigate("Settings")}><Icon name="settings" size={14}/> Account settings</button><button className="btn primary" onClick={onLogout}><Icon name="logout" size={14}/> Sign out</button></div></div></div>; }

function RecordModal({ record, onClose, onAction }) { return <div className="modal-backdrop" onMouseDown={e => e.target === e.currentTarget && onClose()}><div className="modal"><div className="modal-head"><div><span className="eyebrow">RECORD DETAIL</span><h2>{record.name}</h2></div><button className="close" aria-label="Close" onClick={onClose}><Icon name="close" size={17} /></button></div><div className="detail-grid"><div><span>Status</span><StatusBadge status={record.status} /></div><div><span>Score</span><strong>{record.score}/100</strong></div><div><span>Owner</span><strong>{record.owner}</strong></div><div><span>Record ID</span><strong>#{record.id}</strong></div></div><div className="detail-note"><b>Operational summary</b><p className="muted">This record is interactive. Assign it, mark it reviewed, or start its response workflow. Each action changes the workspace immediately.</p>{record.reviewed && <span className="badge good">Reviewed</span>}{record.workflow && <span className="badge warn">{record.workflow}</span>}</div><div className="modal-actions"><button className="btn" onClick={() => onAction("assign")}><Icon name="users" size={14} /> Assign</button><button className="btn" onClick={() => onAction("review")}><Icon name="check" size={14} /> Mark reviewed</button><button className="btn primary" onClick={() => onAction("workflow")}><Icon name="play" size={14} /> Start workflow</button></div></div></div>; }

function AssignModal({ record, onClose, onAssign }) { const [owner, setOwner] = useState(record.owner || "Alex"); return <div className="modal-backdrop" onMouseDown={e => e.target === e.currentTarget && onClose()}><div className="modal"><div className="modal-head"><div><span className="eyebrow">ASSIGN WORK</span><h2>{record.name}</h2></div><button className="close" onClick={onClose}><Icon name="close" size={17} /></button></div><p className="muted">Choose the person responsible for this record. Saving updates the owner and opens Operations.</p><label className="create-form">Owner<select value={owner} onChange={e => setOwner(e.target.value)}><option>Alex</option><option>Jordan</option><option>Taylor</option><option>Morgan</option></select></label><div className="modal-actions"><button className="btn" onClick={onClose}>Cancel</button><button className="btn primary" onClick={() => onAssign(record, owner)}><Icon name="users" size={14} /> Assign & open Operations</button></div></div></div>; }

function ActionModal({ title, body, actions = [], onClose, onAction, messageContext }) {
  const isMessage = title.startsWith("Message ");
  const isInvite = title === "Invite team member";
  const [text, setText] = useState("");
  const [email, setEmail] = useState("");
  const submitCustom = () => {
    if (isMessage) { if (!text.trim()) return; if (messageContext?.onSend) { messageContext.onSend({ to: messageContext.to, toEmail: messageContext.toEmail, text: text.trim() }); } else { onAction({ message: `Message sent to ${title.replace("Message ", "")}` }); } return; }
    if (isInvite) { if (!email.trim() || !email.includes("@")) return; onAction({ message: `Invitation sent to ${email.trim()}` }); return; }
  };
  return <div className="modal-backdrop" onMouseDown={e => e.target === e.currentTarget && onClose()}><div className="modal"><div className="modal-head"><div><span className="eyebrow">WORKSPACE ACTION</span><h2>{title}</h2></div><button className="close" aria-label="Close" onClick={onClose}><Icon name="close" size={17} /></button></div><div className="detail-note"><p className="muted">{body}</p></div>{isMessage && <><div className="message-routing"><div><span>From</span><strong>{messageContext?.from || "Current user"}</strong></div><div><span>To</span><strong>{messageContext?.to || title.replace("Message ", "")}</strong></div></div><label className="action-field">Message<textarea value={text} onChange={e => setText(e.target.value)} placeholder="Write a short workspace message..." rows="4" autoFocus /></label></>}{isInvite && <label className="action-field">Email address<input value={email} onChange={e => setEmail(e.target.value)} placeholder="name@example.com" autoFocus /></label>}<div className="modal-actions"><button className="btn" onClick={onClose}>Cancel</button>{isMessage || isInvite ? <button className="btn primary" onClick={submitCustom}><Icon name={isMessage ? "send" : "mail"} size={14} /> {isMessage ? "Send message" : "Send invite"}</button> : actions.map((a, i) => <button key={i} className={`btn ${a.primary ? "primary" : ""}`} onClick={() => onAction(a)}>{a.label}</button>)}</div></div></div>; }

function CreateModal({ onClose, onSave }) { const [draft, setDraft] = useState({ name: "", owner: "Alex", status: "Monitoring", score: 50 }); const update = (k, v) => setDraft(d => ({ ...d, [k]: v })); const submit = e => { e.preventDefault(); if (!draft.name.trim()) return; onSave({ ...draft, name: draft.name.trim() }); }; return <div className="modal-backdrop" onMouseDown={e => e.target === e.currentTarget && onClose()}><div className="modal"><div className="modal-head"><div><span className="eyebrow">NEW RECORD</span><h2>Create operational record</h2></div><button className="close" aria-label="Close" onClick={onClose}><Icon name="close" size={17} /></button></div><form className="create-form" onSubmit={submit}><label>Name<input autoFocus value={draft.name} onChange={e => update("name", e.target.value)} placeholder="e.g. Incident 201" required /></label><div className="form-two"><label>Owner<select value={draft.owner} onChange={e => update("owner", e.target.value)}><option>Alex</option><option>Jordan</option><option>Taylor</option><option>Morgan</option></select></label><label>Status<select value={draft.status} onChange={e => update("status", e.target.value)}><option>Healthy</option><option>Monitoring</option><option>Attention</option></select></label></div><label>Score<input type="number" min="0" max="100" value={draft.score} onChange={e => update("score", e.target.value)} /></label><div className="modal-actions"><button type="button" className="btn" onClick={onClose}>Cancel</button><button type="submit" className="btn primary"><Icon name="plus" size={14} /> Create record</button></div></form></div></div>; }

export default App;
