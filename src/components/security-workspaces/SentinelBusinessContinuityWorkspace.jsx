import { useMemo, useState } from "react";

const initialTasks = ["Review continuity requirements","Identify operational dependencies","Track continuity actions","Prepare readiness review"].map((label, index) => ({
  id: index + 1,
  label,
  completed: false,
}));

export default function SentinelBusinessContinuityWorkspace() {
  const [tasks, setTasks] = useState(initialTasks);
  const [search, setSearch] = useState("");
  const [newTask, setNewTask] = useState("");
  const [filter, setFilter] = useState("all");
  const [notice, setNotice] = useState("");

  const completed = tasks.filter((task) => task.completed).length;
  const progress = tasks.length
    ? Math.round((completed / tasks.length) * 100)
    : 0;

  const visibleTasks = useMemo(() => {
    const query = search.trim().toLowerCase();

    return tasks.filter((task) => {
      const matchesSearch = task.label.toLowerCase().includes(query);
      const matchesFilter =
        filter === "all" ||
        (filter === "open" && !task.completed) ||
        (filter === "done" && task.completed);

      return matchesSearch && matchesFilter;
    });
  }, [tasks, search, filter]);

  function toggleTask(id) {
    setTasks((current) =>
      current.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
    setNotice("Workspace item updated.");
  }

  function addTask(event) {
    event.preventDefault();

    if (!newTask.trim()) {
      setNotice("Enter a task description first.");
      return;
    }

    setTasks((current) => [
      ...current,
      {
        id: Math.max(0, ...current.map((task) => task.id)) + 1,
        label: newTask.trim(),
        completed: false,
      },
    ]);

    setNewTask("");
    setNotice("New workspace item added.");
  }

  return (
    <main style={styles.page}>
      <header style={styles.header}>
        <div>
          <span style={styles.eyebrow}>SENTINEL SECURITY OPERATIONS</span>
          <h1 style={styles.title}>Business Continuity Workspace</h1>
          <p style={styles.description}>
            Manage security operations activities, review progress, and
            organize follow-up work.
          </p>
        </div>
        <span style={styles.tag}>Workspace module</span>
      </header>

      <section style={styles.metrics} aria-label="Workspace summary">
        <article style={styles.metric}>
          <strong>{tasks.length}</strong>
          <span>Total items</span>
        </article>
        <article style={styles.metric}>
          <strong>{completed}</strong>
          <span>Completed</span>
        </article>
        <article style={styles.metric}>
          <strong>{tasks.length - completed}</strong>
          <span>Open items</span>
        </article>
        <article style={styles.metric}>
          <strong>{progress}%</strong>
          <span>Progress</span>
        </article>
      </section>

      <section style={styles.panel}>
        <div style={styles.panelHeader}>
          <div>
            <h2 style={styles.heading}>Operational checklist</h2>
            <p style={styles.muted}>
              Example workspace records. Changes remain in this component's
              local state.
            </p>
          </div>
        </div>

        <div style={styles.progressTrack}>
          <div
            style={{ ...styles.progressBar, width: `${progress}%` }}
          />
        </div>

        <div style={styles.toolbar}>
          <input
            aria-label="Search workspace items"
            placeholder="Search activities..."
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            style={styles.input}
          />

          <select
            aria-label="Filter workspace items"
            value={filter}
            onChange={(event) => setFilter(event.target.value)}
            style={styles.select}
          >
            <option value="all">All items</option>
            <option value="open">Open items</option>
            <option value="done">Completed items</option>
          </select>
        </div>

        <ul style={styles.list}>
          {visibleTasks.map((task) => (
            <li key={task.id} style={styles.listItem}>
              <label style={styles.taskLabel}>
                <input
                  type="checkbox"
                  checked={task.completed}
                  onChange={() => toggleTask(task.id)}
                />
                <span
                  style={{
                    ...styles.taskText,
                    ...(task.completed ? styles.completed : {}),
                  }}
                >
                  {task.label}
                </span>
              </label>
              <span
                style={task.completed ? styles.doneBadge : styles.openBadge}
              >
                {task.completed ? "Completed" : "Open"}
              </span>
            </li>
          ))}
          {visibleTasks.length === 0 && (
            <li style={styles.empty}>No matching activities found.</li>
          )}
        </ul>
      </section>

      <section style={styles.panel}>
        <h2 style={styles.heading}>Add an activity</h2>
        <form onSubmit={addTask} style={styles.form}>
          <input
            aria-label="New activity"
            placeholder="Describe a security activity..."
            value={newTask}
            onChange={(event) => setNewTask(event.target.value)}
            style={styles.input}
          />
          <button type="submit" style={styles.button}>
            Add activity
          </button>
        </form>
        {notice && (
          <p role="status" aria-live="polite" style={styles.notice}>
            {notice}
          </p>
        )}
      </section>
    </main>
  );
}

const styles = {
  page: {
    display: "grid",
    gap: 20,
    padding: 24,
    color: "#182638",
    fontFamily: "Arial, sans-serif",
  },
  header: {
    display: "flex",
    flexWrap: "wrap",
    justifyContent: "space-between",
    alignItems: "center",
    gap: 14,
  },
  eyebrow: {
    color: "#0d9488",
    fontSize: 11,
    fontWeight: 700,
    letterSpacing: 1.5,
  },
  title: { fontSize: 27, margin: "8px 0" },
  description: { color: "#64748b", lineHeight: 1.6, margin: 0 },
  tag: {
    background: "#e0f2f1",
    color: "#0f766e",
    borderRadius: 20,
    padding: "8px 13px",
    fontSize: 12,
    fontWeight: 700,
  },
  metrics: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(130px, 1fr))",
    gap: 12,
  },
  metric: {
    display: "grid",
    gap: 6,
    padding: 17,
    border: "1px solid #dce5ec",
    borderRadius: 11,
    background: "#fff",
  },
  metricValue: { fontSize: 25, fontWeight: 700 },
  panel: {
    padding: 20,
    background: "#fff",
    border: "1px solid #dce5ec",
    borderRadius: 13,
    minWidth: 0,
  },
  panelHeader: {
    display: "flex",
    justifyContent: "space-between",
    gap: 12,
  },
  heading: { fontSize: 17, margin: "0 0 7px" },
  muted: { color: "#64748b", fontSize: 12, lineHeight: 1.6 },
  progressTrack: {
    height: 7,
    background: "#e8eef2",
    borderRadius: 10,
    overflow: "hidden",
    margin: "17px 0",
  },
  progressBar: {
    height: "100%",
    background: "#0d9488",
    transition: "width 180ms ease",
  },
  toolbar: {
    display: "flex",
    flexWrap: "wrap",
    gap: 10,
    marginBottom: 14,
  },
  input: {
    flex: "1 1 220px",
    minWidth: 0,
    padding: "11px 12px",
    border: "1px solid #cbd5e1",
    borderRadius: 8,
    background: "#fff",
  },
  select: {
    padding: "10px 12px",
    border: "1px solid #cbd5e1",
    borderRadius: 8,
    background: "#fff",
  },
  list: { listStyle: "none", margin: 0, padding: 0 },
  listItem: {
    display: "flex",
    flexWrap: "wrap",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 10,
    padding: "13px 3px",
    borderBottom: "1px solid #edf1f4",
  },
  taskLabel: {
    display: "flex",
    alignItems: "center",
    gap: 10,
    flex: "1 1 200px",
  },
  taskText: { fontSize: 13 },
  completed: { color: "#94a3b8", textDecoration: "line-through" },
  doneBadge: {
    color: "#047857",
    background: "#d1fae5",
    borderRadius: 15,
    padding: "5px 9px",
    fontSize: 11,
    fontWeight: 700,
  },
  openBadge: {
    color: "#b45309",
    background: "#fef3c7",
    borderRadius: 15,
    padding: "5px 9px",
    fontSize: 11,
    fontWeight: 700,
  },
  empty: { textAlign: "center", padding: 22, color: "#64748b" },
  form: { display: "flex", flexWrap: "wrap", gap: 10 },
  button: {
    border: 0,
    borderRadius: 8,
    padding: "11px 17px",
    background: "#0f766e",
    color: "#fff",
    fontWeight: 700,
    cursor: "pointer",
  },
  notice: { color: "#0f766e", fontSize: 12 },
};
