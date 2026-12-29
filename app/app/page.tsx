"use client";

import { useEffect, useMemo, useState } from "react";
import { ThemeToggle } from "@/components/theme-toggle";

type Task = { id: string; title: string; key: string; priority: "High" | "Medium" | "Low"; comments: number; assignee: string };
type Column = { id: string; title: string; accent: string; tasks: Task[] };

const initialColumns: Column[] = [
  { id: "backlog", title: "Backlog", accent: "#8d86a8", tasks: [
    { id: "1", title: "Define onboarding checklist", key: "FD-41", priority: "Medium", comments: 2, assignee: "AM" },
    { id: "2", title: "Review workspace permissions", key: "FD-42", priority: "High", comments: 5, assignee: "JR" },
  ] },
  { id: "progress", title: "In progress", accent: "#5f79dc", tasks: [
    { id: "3", title: "Build realtime board sync", key: "FD-38", priority: "High", comments: 8, assignee: "SL" },
    { id: "4", title: "Polish task drawer", key: "FD-39", priority: "Low", comments: 1, assignee: "AM" },
  ] },
  { id: "done", title: "Done", accent: "#48a87a", tasks: [
    { id: "5", title: "Create project shell", key: "FD-37", priority: "Medium", comments: 3, assignee: "JR" },
  ] },
];

const nav = [
  ["grid", "Board"], ["check", "My tasks"], ["inbox", "Inbox"], ["chart", "Analytics"], ["clock", "Replay"],
];

export default function AppPage() {
  const [columns, setColumns] = useState(initialColumns);
  const [dragged, setDragged] = useState<{ taskId: string; from: string } | null>(null);
  const [query, setQuery] = useState("");
  const [dataStatus, setDataStatus] = useState("Loading demo board…");

  useEffect(() => {
    let active = true;
    async function loadDemo() {
      try {
        const seed = await fetch("/api/demo/seed", { method: "POST" });
        if (!seed.ok) throw new Error("Seed request failed");
        const { projectId } = await seed.json();
        const board = await fetch(`/api/projects/${projectId}/board`);
        if (!board.ok) throw new Error("Board request failed");
        const snapshot = await board.json();
        if (!active) return;
        setColumns(snapshot.columns.map((column: { id: string; name: string; isDone: number }) => ({
          id: column.id,
          title: column.name,
          accent: column.isDone ? "#48a87a" : column.name === "In progress" ? "#5f79dc" : "#8d86a8",
          tasks: snapshot.tasks.filter((task: { columnId: string }) => task.columnId === column.id).map((task: { id: string; title: string; number: number; priority: string }) => ({
            id: task.id,
            title: task.title,
            key: `PRD-${task.number}`,
            priority: task.priority === "high" ? "High" : task.priority === "low" ? "Low" : "Medium",
            comments: 0,
            assignee: "AM",
          })),
        })));
        setDataStatus("Demo board synced");
      } catch {
        if (active) setDataStatus("Demo data unavailable");
      }
    }
    loadDemo();
    return () => { active = false; };
  }, []);

  const visibleColumns = useMemo(() => columns.map((column) => ({
    ...column,
    tasks: column.tasks.filter((task) => `${task.title} ${task.key}`.toLowerCase().includes(query.toLowerCase())),
  })), [columns, query]);

  function moveTask(targetColumnId: string) {
    if (!dragged) return;
    setColumns((current) => {
      const task = current.flatMap((column) => column.tasks).find((item) => item.id === dragged.taskId);
      if (!task) return current;
      return current.map((column) => ({
        ...column,
        tasks: column.id === dragged.from
          ? column.tasks.filter((item) => item.id !== dragged.taskId)
          : column.id === targetColumnId ? [...column.tasks, task] : column.tasks,
      }));
    });
    setDragged(null);
  }

  return (
    <main className="app-shell">
      <aside className="side-rail">
        <a className="brand" href="/" aria-label="FlowDesk home"><span>F</span><b>FlowDesk</b></a>
        <div className="workspace-label">WORKSPACE</div>
        <button className="workspace-switcher">Acme Studio <span>⌄</span></button>
        <div className="workspace-label">PROJECT</div>
        <button className="project-active">Product Sprint</button>
        <nav aria-label="Project navigation">
          {nav.map(([icon, label], index) => (
            <button className={index === 0 ? "nav-item active" : "nav-item"} key={label}>
              <span className="nav-icon">{icon === "grid" ? "▦" : icon === "check" ? "✓" : icon === "inbox" ? "▣" : icon === "chart" ? "⌁" : "◷"}</span>{label}
              {label === "Inbox" && <span className="nav-count">3</span>}
            </button>
          ))}
        </nav>
        <div className="rail-footer"><div className="avatar avatar-coral">AM</div><div><b>Alex Morgan</b><small>FlowDesk member</small></div></div>
      </aside>

      <section className="app-content">
        <header className="app-header">
          <div className="breadcrumb"><b>Acme Studio</b><span>/</span>Product Sprint</div>
          <label className="command-search"><span>⌕</span><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search or press ⌘K" /><kbd>⌘ K</kbd></label>
          <span className="live-pill"><i />Live</span>
          <ThemeToggle compact />
          <div className="header-avatars"><span>SL</span><span>JR</span><span>+3</span></div>
          <span className="data-status" title={dataStatus}>{dataStatus}</span>
        </header>

        <div className="board-heading">
          <div><p>Monday, 28 December · London 14:12 · Tokyo 23:12</p><h1>Product board</h1></div>
          <button className="primary-button">+ Add task</button>
        </div>

        <section className="today-pulse" aria-label="Today pulse">
          <div className="pulse-main"><small>TODAY</small><strong>3 priorities need attention</strong></div>
          <div><small>BLOCKED</small><strong>2 tasks</strong></div>
          <div><small>CATCH ME UP</small><strong>7 changes</strong></div>
          <div className="pulse-team"><small>TEAM</small><div className="presence-stack"><i>SL</i><i>JR</i><i>AM</i><span>5 viewing</span></div></div>
        </section>

        <div className="board">
          {visibleColumns.map((column) => (
            <section className="board-column" key={column.id} onDragOver={(event) => event.preventDefault()} onDrop={() => moveTask(column.id)}>
              <div className="column-heading"><div><i style={{ background: column.accent }} /><h2>{column.title}</h2><span>{column.tasks.length}</span></div><button aria-label={`More options for ${column.title}`}>•••</button></div>
              <div className="task-list">
                {column.tasks.map((task) => (
                  <article draggable onDragStart={() => setDragged({ taskId: task.id, from: column.id })} className="task-card" key={task.id}>
                    <div className="task-meta"><span>{task.key}</span><b className={`priority ${task.priority.toLowerCase()}`}>{task.priority}</b></div>
                    <h3>{task.title}</h3>
                    <div className="task-footer"><span>◷ Dec 28</span><span>◯ {task.comments}</span><div className="avatar">{task.assignee}</div></div>
                  </article>
                ))}
                <button className="quick-add">+ Add task</button>
              </div>
            </section>
          ))}
        </div>
      </section>
    </main>
  );
}
