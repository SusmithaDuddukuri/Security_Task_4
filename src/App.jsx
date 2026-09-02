import React, { useEffect, useMemo, useState } from "react";
import { records, roles } from "./data.js";

const NAV = [
  ["Overview", "⌂", "Command center"],
  ["Operations", "◈", "Live work"],
  ["Analytics", "◒", "Security insights"],
  ["Alerts", "⚠", "Detection queue"],
  ["Projects", "▣", "Programs"],
  ["Reports", "▤", "Generated reports"],
  ["Team", "♟", "People & roles"],
  ["Settings", "⚙", "Workspace setup"],
];
const USERS = { Administrator: "admin@local", "Security Analyst": "operator@local", "Incident Responder": "engineer@local", Auditor: "auditor@local", Manager: "manager@local" };
const PASS = { Administrator: "admin123", "Security Analyst": "operator123", "Incident Responder": "engineer123", Auditor: "auditor123", Manager: "manager123" };
const DOMAIN_MODULE_COUNT = 180;

function Login({ onLogin }) {
  const [role, setRole] = useState(roles[0]);
  const [email, setEmail] = useState(USERS[roles[0]]);
  const [password, setPassword] = useState(PASS[roles[0]]);
  const [error, setError] = useState("");
  const pick = (r) => { setRole(r); setEmail(USERS[r]); setPassword(PASS[r]); setError(""); };
  const submit = (e) => {
    e.preventDefault();
    if (email !== USERS[role] || password !== PASS[role]) return setError("Invalid credentials for selected role");
    const session = { role, email };
    localStorage.setItem("sentinel-security-ops:session", JSON.stringify(session));
    onLogin(session);
  };
  return <div className="login"><div className="loginbox">
    <div className="hero"><div className="brand"><span className="mark">S</span>SENTINEL</div><span className="eyebrow">SECURITY OPERATIONS</span><h1>Security Operations Platform</h1><p>Role-based security operations workspace with responsive workflows, synthetic records and fast local interactions.</p><div className="hero-points"><span>✓ Live workspace</span><span>✓ Role-aware access</span><span>✓ Local synthetic data</span></div></div>
    <div className="formbox"><h2>Sign in</h2><p className="muted">Select your workspace.</p><div className="roles">{roles.map(r => <button type="button" key={r} className={role === r ? "sel" : ""} onClick={() => pick(r)}>{r}</button>)}</div><form className="form" onSubmit={submit}><label>Email<input value={email} onChange={e => setEmail(e.target.value)} autoComplete="username" /></label><label>Password<input value={password} onChange={e => setPassword(e.target.value)} type="password" autoComplete="current-password" /></label>{error && <span className="badge bad">{error}</span>}<button className="btn primary full" type="submit">Sign in securely →</button></form><p className="footer-note">Synthetic identities only. No sensitive information is required.</p></div>
  </div></div>;
}

function App() {
  const [session, setSession] = useState(() => { try { return JSON.parse(localStorage.getItem("sentinel-security-ops:session")) || null; } catch { return null; } });
  const [page, setPage] = useState("Overview");
  const [q, setQ] = useState("");
  const [theme, setTheme] = useState(() => localStorage.getItem("sentinel-security-ops:theme") || "light");
  const [toast, setToast] = useState("");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [modal, setModal] = useState(null);
  const [items, setItems] = useState(records);
  const [lastRefresh, setLastRefresh] = useState("Just now");

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem("sentinel-security-ops:theme", theme);
  }, [theme]);

  const filtered = useMemo(() => items.filter(r => !q || JSON.stringify(r).toLowerCase().includes(q.toLowerCase())), [items, q]);
  const act = (message) => { setToast(message); window.clearTimeout(window.__sentinelToast); window.__sentinelToast = window.setTimeout(() => setToast(""), 1800); };
  const navigate = (next) => { setPage(next); setMobileOpen(false); setQ(""); window.scrollTo({ top: 0, behavior: "smooth" }); };
  const logout = () => { localStorage.removeItem("sentinel-security-ops:session"); setSession(null); };
  const toggleTheme = () => setTheme(t => t === "dark" ? "light" : "dark");
  const refresh = () => { setLastRefresh("Just now"); act("Workspace refreshed"); };
  const openRecord = (record) => setModal({ type: "record", record });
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
  const stats = [filtered.length, filtered.filter(r => r.status === "Healthy").length, Math.round(filtered.reduce((a, r) => a + r.score, 0) / Math.max(1, filtered.length)), DOMAIN_MODULE_COUNT];
  const meta = NAV.find(n => n[0] === page);

  return <div className="app">
    <aside className={`side ${mobileOpen ? "mobile-open" : ""}`}><div className="brand"><span className="mark">S</span>SENTINEL</div><div className="workspace-label">Workspace</div><nav className="nav">{NAV.map(([name, icon, desc]) => <button className={page === name ? "active" : ""} key={name} onClick={() => navigate(name)}><span className="nav-icon">{icon}</span><span><strong>{name}</strong><small>{desc}</small></span></button>)}</nav><div className="side-bottom"><div className="session-card"><span className="avatar small">{session.role[0]}</span><div><strong>{session.role}</strong><small>{session.email}</small></div></div><button className="signout" onClick={logout}>↪ Sign out</button></div></aside>
    {mobileOpen && <button className="scrim" aria-label="Close menu" onClick={() => setMobileOpen(false)} />}
    <main className="main"><header className="top"><button className="icon mobile" aria-label="Open menu" onClick={() => setMobileOpen(true)}>☰</button><div className="title"><span>{page}</span><small>/ {session.role}</small></div><div className="search"><span>⌕</span><input value={q} onChange={e => setQ(e.target.value)} placeholder="Search workspace" /></div><button className="icon theme-toggle" aria-label="Toggle theme" onClick={toggleTheme}>{theme === "dark" ? "☀" : "◐"}</button><div className="avatar">{session.role[0]}</div></header>
      <section className={`content page-${page.toLowerCase()}`}><div className="head"><div><span className="eyebrow">{meta?.[2]}</span><h1>{page === "Overview" ? "SENTINEL Command Center" : page}</h1><p>{pageDescription(page)}</p></div><div className="actions"><button className="btn" onClick={refresh}>↻ Refresh</button><button className="btn primary" onClick={createRecord}>＋ Create</button></div></div>
        <PageContent page={page} data={filtered} stats={stats} act={act} openRecord={openRecord} createRecord={createRecord} exportData={exportData} lastRefresh={lastRefresh} navigate={navigate} />
      </section>
    </main>
    {modal?.type === "record" && <RecordModal record={modal.record} onClose={() => setModal(null)} onAction={(m) => { setModal(null); act(m); }} />}
    {modal?.type === "create" && <CreateModal onClose={() => setModal(null)} onSave={saveRecord} />}
    {toast && <div className="toast">✓ {toast}</div>}
  </div>;
}

function pageDescription(page) {
  const text = { Overview: "A fast operational snapshot of your security workspace.", Operations: "Coordinate active investigations, incidents and response work.", Analytics: "Inspect risk, health and activity trends across the workspace.", Alerts: "Review detection signals and prioritize what needs attention.", Projects: "Track security programs, milestones and delivery status.", Reports: "Generate, review and export operational security reports.", Team: "Manage workspace participants, responsibilities and coverage.", Settings: "Configure workspace behavior and operational preferences." };
  return text[page];
}

function PageContent({ page, data, stats, act, openRecord, createRecord, exportData, lastRefresh, navigate }) {
  if (page === "Overview") return <Overview data={data} stats={stats} openRecord={openRecord} createRecord={createRecord} act={act} navigate={navigate} lastRefresh={lastRefresh} />;
  if (page === "Operations") return <Operations data={data} openRecord={openRecord} createRecord={createRecord} act={act} />;
  if (page === "Analytics") return <Analytics data={data} />;
  if (page === "Alerts") return <Alerts data={data} openRecord={openRecord} act={act} />;
  if (page === "Projects") return <Projects data={data} act={act} />;
  if (page === "Reports") return <Reports data={data} exportData={exportData} act={act} />;
  if (page === "Team") return <Team act={act} />;
  return <Settings act={act} />;
}

function StatCard({ label, value, note, icon }) { return <div className="card stat-card"><div className="stat-top"><span className="stat-icon">{icon}</span><span className="label">{label}</span></div><div className="value">{value}</div><div className="muted">{note}</div></div>; }
function StatusBadge({ status }) { return <span className={`badge ${status === "Healthy" ? "good" : status === "Attention" ? "bad" : "warn"}`}>{status}</span>; }

function Overview({ data, stats, openRecord, createRecord, act, navigate, lastRefresh }) {
  return <><div className="grid">{[["Active objects", stats[0], "Across the current workspace", "◈"], ["Healthy", stats[1], "Within expected thresholds", "✓"], ["Average score", stats[2], "Out of 100", "◒"], ["Modules", stats[3], "Security domain modules", "▦"]].map(x => <StatCard key={x[0]} label={x[0]} value={x[1]} note={x[2]} icon={x[3]} />)}</div>
    <div className="overview-grid"><div className="card table-card"><div className="card-head"><div><b>Operational activity</b><p className="muted">Recent records and actions</p></div><button className="link-btn" onClick={() => navigate("Operations")}>View all →</button></div><RecordTable data={data.slice(0, 10)} onView={openRecord} /></div><div className="card trend-card"><div className="card-head"><div><b>Performance trend</b><p className="muted">Current activity scores</p></div><span className="trend-live">● Live</span></div><div className="chart">{data.slice(0, 12).map(r => <div className="bar" key={r.id} style={{ height: `${Math.max(12, r.score * 1.65)}%` }} title={`${r.name}: ${r.score}`} />)}</div><div className="chart-labels"><span>Recent</span><span>Current</span></div></div></div>
    <div className="three"><div className="card quick-card"><span className="eyebrow">Response</span><h3>Start a workflow</h3><p className="muted">Create a new operational record and send it directly into the workspace.</p><button className="btn primary" onClick={createRecord}>＋ New record</button></div><div className="card quick-card"><span className="eyebrow">Coverage</span><h3>Domain health</h3><div className="health-number">94%</div><div className="progress"><i style={{ width: "94%" }} /></div><p className="muted">All core modules responding normally.</p></div><div className="card quick-card"><span className="eyebrow">Workspace</span><h3>Quick actions</h3><div className="quick-links"><button onClick={() => act("Report opened")}>▤ View report</button><button onClick={() => act("Response workflow started")}>▷ Start response</button><button onClick={() => act(`Last refreshed ${lastRefresh}`)}>◷ Refresh status</button></div></div></div></>;
}

function RecordTable({ data, onView }) { return <div className="table-wrap"><table className="table"><thead><tr><th>Object</th><th>Status</th><th>Score</th><th>Owner</th><th /></tr></thead><tbody>{data.length ? data.map(r => <tr key={r.id}><td><strong>{r.name}</strong><small>ID {r.id}</small></td><td><StatusBadge status={r.status} /></td><td><span className="score">{r.score}</span></td><td>{r.owner}</td><td><button className="btn compact" onClick={() => onView(r)}>Open</button></td></tr>) : <tr><td colSpan="5" className="empty">No matching records.</td></tr>}</tbody></table></div>; }

function Operations({ data, openRecord, createRecord, act }) { return <><div className="operation-hero"><div><span className="eyebrow">LIVE QUEUE</span><h2>Response operations</h2><p>Move work from detection to resolution without leaving the workspace.</p></div><button className="btn primary" onClick={createRecord}>＋ Create operation</button></div><div className="kanban">{[["Attention", "Needs action"], ["Monitoring", "In progress"], ["Healthy", "Resolved / stable"]].map(([status, label]) => <div className="lane" key={status}><div className="lane-head"><span><b>{label}</b><small>{status}</small></span><strong>{data.filter(r => r.status === status).length}</strong></div>{data.filter(r => r.status === status).slice(0, 5).map(r => <button className="work-card" key={r.id} onClick={() => openRecord(r)}><div><b>{r.name}</b><span>{r.owner}</span></div><StatusBadge status={r.status} /><div className="mini-progress"><i style={{ width: `${r.score}%` }} /></div></button>)}{!data.filter(r => r.status === status).length && <div className="empty-box">Nothing here</div>}</div>)}</div><div className="card table-card"><div className="card-head"><div><b>All active operations</b><p className="muted">Open any item for full details.</p></div><button className="btn" onClick={() => act("Operations synchronized")}>Sync now</button></div><RecordTable data={data.slice(0, 16)} onView={openRecord} /></div></>; }

function Analytics({ data }) { const avg = Math.round(data.reduce((a, r) => a + r.score, 0) / Math.max(1, data.length)); const buckets = [data.filter(r => r.score < 25).length, data.filter(r => r.score >= 25 && r.score < 50).length, data.filter(r => r.score >= 50 && r.score < 75).length, data.filter(r => r.score >= 75).length]; return <><div className="grid">{[["Risk index", avg, "Current workspace average"], ["Healthy rate", `${Math.round(data.filter(r => r.status === "Healthy").length / Math.max(1, data.length) * 100)}%`, "Stable records"], ["High-score objects", buckets[3], "Score ≥ 75"], ["Tracked objects", data.length, "Search-aware total"]].map((x, i) => <StatCard key={x[0]} label={x[0]} value={x[1]} note={x[2]} icon={["◒", "✓", "↑", "#"][i]} />)}</div><div className="analytics-grid"><div className="card"><div className="card-head"><div><b>Score distribution</b><p className="muted">Objects grouped by operational score</p></div></div><div className="distribution">{buckets.map((n, i) => <div className="dist-row" key={i}><span>{["0–24", "25–49", "50–74", "75–100"][i]}</span><div><i style={{ width: `${Math.max(4, n / Math.max(1, Math.max(...buckets)) * 100)}%` }} /></div><strong>{n}</strong></div>)}</div></div><div className="card insight-card"><span className="eyebrow">INSIGHT</span><h3>{avg >= 70 ? "Strong operational posture" : "Focus on risk reduction"}</h3><p className="muted">Use the Operations and Alerts views to prioritize records requiring attention. All calculations are local and update instantly as the search changes.</p><div className="insight-stat"><span>Healthy</span><b>{data.filter(r => r.status === "Healthy").length}</b></div><div className="insight-stat"><span>Attention</span><b>{data.filter(r => r.status === "Attention").length}</b></div></div></div></>; }

function Alerts({ data, openRecord, act }) { const alerts = data.filter(r => r.status !== "Healthy").slice(0, 12); return <><div className="alert-summary"><div><span className="eyebrow">DETECTION QUEUE</span><h2>{alerts.length} alerts need review</h2><p>Prioritized from current synthetic workspace records.</p></div><button className="btn" onClick={() => act("All alerts marked as reviewed")}>✓ Mark reviewed</button></div><div className="alert-grid">{alerts.map((r, i) => <div className={`alert-card ${r.status === "Attention" ? "critical" : "watch"}`} key={r.id}><div className="alert-top"><span className="alert-symbol">{r.status === "Attention" ? "!" : "~"}</span><StatusBadge status={r.status} /></div><h3>{r.name}</h3><p className="muted">Detection event assigned to <b>{r.owner}</b>.</p><div className="alert-meta"><span>Score <b>{r.score}</b></span><span>#{String(i + 1).padStart(2, "0")}</span></div><button className="btn full" onClick={() => openRecord(r)}>View alert →</button></div>)}</div>{!alerts.length && <div className="card empty">No alerts match your search.</div>}</>; }

function Projects({ data, act }) { const projects = [["Zero Trust rollout", "82%", "4 milestones remaining"], ["Endpoint hardening", "67%", "8 assets in scope"], ["Incident readiness", "91%", "2 actions open"], ["Cloud posture", "54%", "12 findings mapped"]]; return <><div className="project-banner"><div><span className="eyebrow">PROGRAM PORTFOLIO</span><h2>Security initiatives</h2><p>Keep strategic work visible while operational queues stay focused.</p></div><button className="btn primary" onClick={() => act("Project creation form opened")}>＋ New project</button></div><div className="project-grid">{projects.map((p, i) => <div className="project-card" key={p[0]}><div className="project-icon">{["ZT", "EH", "IR", "CP"][i]}</div><span className="muted">Project {String(i + 1).padStart(2, "0")}</span><h3>{p[0]}</h3><p className="muted">{p[2]}</p><div className="project-progress"><i style={{ width: p[1] }} /></div><div className="project-foot"><b>{p[1]}</b><button className="link-btn" onClick={() => act(`${p[0]} opened`)}>Open →</button></div></div>)}</div><div className="card project-table"><div className="card-head"><div><b>Project-linked objects</b><p className="muted">Operational records currently in scope.</p></div></div><RecordTable data={data.slice(0, 8)} onView={(r) => act(`${r.name} opened from Projects`)} /></div></>; }

function Reports({ data, exportData, act }) { const reports = [["Executive security posture", "Weekly", "Ready"], ["Incident response summary", "Daily", "Ready"], ["Risk register", "On demand", "Draft"], ["Compliance evidence pack", "Monthly", "Ready"]]; return <><div className="report-hero"><div><span className="eyebrow">REPORT CENTER</span><h2>Evidence & reporting</h2><p>{data.length} objects available for the current report scope.</p></div><button className="btn primary" onClick={exportData}>⇩ Export CSV</button></div><div className="report-grid">{reports.map(r => <div className="report-card" key={r[0]}><div className="report-icon">▤</div><div className="report-copy"><h3>{r[0]}</h3><span className="muted">{r[1]} · {r[2]}</span></div><button className="btn" onClick={() => act(`${r[0]} opened`)}>Open</button></div>)}</div><div className="card"><div className="card-head"><div><b>Report actions</b><p className="muted">Fast, local actions with no server wait.</p></div></div><div className="action-grid"><button className="action-tile" onClick={exportData}><b>Export current view</b><span>Download CSV</span></button><button className="action-tile" onClick={() => act("Report generation started") }><b>Generate report</b><span>Build from current data</span></button><button className="action-tile" onClick={() => act("Report schedule opened") }><b>Schedule</b><span>Configure recurring delivery</span></button></div></div></>; }

function Team({ act }) { const people = [["Alex", "Security Analyst", "24 active items"], ["Jordan", "Incident Responder", "18 active items"], ["Taylor", "Manager", "15 active items"], ["Morgan", "Auditor", "11 active items"]]; return <><div className="team-banner"><div><span className="eyebrow">PEOPLE & COVERAGE</span><h2>Response team</h2><p>Clear ownership makes every operational queue actionable.</p></div><button className="btn primary" onClick={() => act("Invite flow opened")}>＋ Invite member</button></div><div className="team-grid">{people.map((p, i) => <div className="person-card" key={p[0]}><div className="person-top"><span className="person-avatar">{p[0][0]}</span><span className="online">● Online</span></div><h3>{p[0]}</h3><b>{p[1]}</b><p className="muted">{p[2]}</p><div className="person-actions"><button className="btn" onClick={() => act(`${p[0]}'s profile opened`)}>Profile</button><button className="btn" onClick={() => act(`Message composer opened for ${p[0]}`)}>Message</button></div></div>)}</div><div className="card coverage"><div className="card-head"><div><b>Coverage today</b><p className="muted">Current assignment balance</p></div><strong>87%</strong></div><div className="progress large"><i style={{ width: "87%" }} /></div></div></>; }

function Settings({ act }) { const [saved, setSaved] = useState(false); const save = () => { setSaved(true); act("Settings saved"); window.setTimeout(() => setSaved(false), 1500); }; return <><div className="settings-layout"><div className="card settings-nav"><span className="setting-active">General</span><button onClick={() => act("Notification settings selected")}>Notifications</button><button onClick={() => act("Access settings selected")}>Access control</button><button onClick={() => act("Data settings selected")}>Data & retention</button></div><div className="card settings-form"><div className="card-head"><div><b>Workspace preferences</b><p className="muted">These controls are local to this demo workspace.</p></div></div><label className="setting-row"><span><b>Compact tables</b><small>Use tighter row spacing in operational lists.</small></span><input type="checkbox" defaultChecked /></label><label className="setting-row"><span><b>Live status</b><small>Show operational status indicators.</small></span><input type="checkbox" defaultChecked /></label><label className="setting-row"><span><b>Confirmation prompts</b><small>Ask before destructive actions.</small></span><input type="checkbox" /></label><div className="settings-actions"><button className="btn" onClick={() => act("Settings reset")}>Reset</button><button className="btn primary" onClick={save}>{saved ? "✓ Saved" : "Save changes"}</button></div></div></div><div className="settings-note"><span>i</span><div><b>Performance note</b><p>Security domain definitions remain in the repository, while the dashboard loads only the data it needs so sign-in and navigation stay responsive.</p></div></div></>; }

function RecordModal({ record, onClose, onAction }) { return <div className="modal-backdrop" onMouseDown={e => e.target === e.currentTarget && onClose()}><div className="modal"><div className="modal-head"><div><span className="eyebrow">RECORD DETAIL</span><h2>{record.name}</h2></div><button className="close" aria-label="Close" onClick={onClose}>×</button></div><div className="detail-grid"><div><span>Status</span><StatusBadge status={record.status} /></div><div><span>Score</span><strong>{record.score}/100</strong></div><div><span>Owner</span><strong>{record.owner}</strong></div><div><span>Record ID</span><strong>#{record.id}</strong></div></div><div className="detail-note"><b>Operational summary</b><p className="muted">This synthetic record is ready for review. Use the actions below to continue the workflow without leaving the current page.</p></div><div className="modal-actions"><button className="btn" onClick={() => onAction(`${record.name} assigned to ${record.owner}`)}>Assign</button><button className="btn" onClick={() => onAction(`${record.name} marked reviewed`)}>Mark reviewed</button><button className="btn primary" onClick={() => onAction(`${record.name} workflow started`)}>Start workflow →</button></div></div></div>; }

function CreateModal({ onClose, onSave }) { const [draft, setDraft] = useState({ name: "", owner: "Alex", status: "Monitoring", score: 50 }); const update = (k, v) => setDraft(d => ({ ...d, [k]: v })); const submit = e => { e.preventDefault(); if (!draft.name.trim()) return; onSave({ ...draft, name: draft.name.trim() }); }; return <div className="modal-backdrop" onMouseDown={e => e.target === e.currentTarget && onClose()}><div className="modal"><div className="modal-head"><div><span className="eyebrow">NEW RECORD</span><h2>Create operational record</h2></div><button className="close" aria-label="Close" onClick={onClose}>×</button></div><form className="create-form" onSubmit={submit}><label>Name<input autoFocus value={draft.name} onChange={e => update("name", e.target.value)} placeholder="e.g. Incident 201" required /></label><div className="form-two"><label>Owner<select value={draft.owner} onChange={e => update("owner", e.target.value)}><option>Alex</option><option>Jordan</option><option>Taylor</option><option>Morgan</option></select></label><label>Status<select value={draft.status} onChange={e => update("status", e.target.value)}><option>Healthy</option><option>Monitoring</option><option>Attention</option></select></label></div><label>Score<input type="number" min="0" max="100" value={draft.score} onChange={e => update("score", e.target.value)} /></label><div className="modal-actions"><button type="button" className="btn" onClick={onClose}>Cancel</button><button type="submit" className="btn primary">Create record →</button></div></form></div></div>; }

export default App;
