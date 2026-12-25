"use client";

import { useMemo, useState } from "react";

type Task = { id: string; title: string; key: string; priority: "High" | "Medium" | "Low" };
type Column = { id: string; title: string; tasks: Task[] };

const initialColumns: Column[] = [
  {
    id: "backlog",
    title: "Backlog",
    tasks: [
      { id: "1", title: "Define onboarding checklist", key: "FD-41", priority: "Medium" },
      { id: "2", title: "Review workspace permissions", key: "FD-42", priority: "High" },
    ],
  },
  {
    id: "progress",
    title: "In progress",
    tasks: [
      { id: "3", title: "Build realtime board sync", key: "FD-38", priority: "High" },
      { id: "4", title: "Polish task drawer", key: "FD-39", priority: "Low" },
    ],
  },
  {
    id: "done",
    title: "Done",
    tasks: [{ id: "5", title: "Create project shell", key: "FD-37", priority: "Medium" }],
  },
];

export default function Home() {
  const [columns, setColumns] = useState(initialColumns);
  const [dragged, setDragged] = useState<{ taskId: string; from: string } | null>(null);
  const [query, setQuery] = useState("");

  const visibleColumns = useMemo(
    () =>
      columns.map((column) => ({
        ...column,
        tasks: column.tasks.filter((task) =>
          `${task.title} ${task.key}`.toLowerCase().includes(query.toLowerCase()),
        ),
      })),
    [columns, query],
  );

  function moveTask(targetColumnId: string) {
    if (!dragged) return;
    setColumns((current) => {
      const task = current.flatMap((column) => column.tasks).find((item) => item.id === dragged.taskId);
      if (!task) return current;
      return current.map((column) => ({
        ...column,
        tasks:
          column.id === dragged.from
            ? column.tasks.filter((item) => item.id !== dragged.taskId)
            : column.id === targetColumnId
              ? [...column.tasks, task]
              : column.tasks,
      }));
    });
    setDragged(null);
  }

  return (
    <main className="min-h-screen bg-[#f7f8fa] text-[#202124]">
      <header className="flex h-16 items-center border-b border-[#e7e9ed] bg-white px-6">
        <div className="flex items-center gap-3">
          <div className="grid size-8 place-items-center rounded-lg bg-[#5b57d9] font-bold text-white">F</div>
          <strong className="text-lg">FlowDesk</strong>
          <span className="rounded-md bg-[#eff0ff] px-2 py-1 text-xs font-semibold text-[#5652c8]">Product</span>
        </div>
        <div className="mx-auto flex w-[360px] items-center rounded-lg border border-[#dde0e6] bg-[#fafafa] px-3 py-2">
          <span className="mr-2 text-[#8a9099]">⌕</span>
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search tasks..."
            className="w-full bg-transparent text-sm outline-none"
            aria-label="Search tasks"
          />
          <kbd className="rounded border bg-white px-1.5 text-xs text-[#777]">⌘K</kbd>
        </div>
        <div className="flex items-center gap-3">
          <span className="rounded-full bg-[#edf8f1] px-3 py-1 text-xs font-semibold text-[#287947]">● Live</span>
          <div className="size-8 rounded-full bg-[#d8d5ff] text-center text-sm leading-8">AM</div>
        </div>
      </header>

      <section className="p-8">
        <div className="mb-6 flex items-end justify-between">
          <div>
            <p className="mb-1 text-xs font-semibold uppercase tracking-[0.14em] text-[#858a94]">Acme / Product</p>
            <h1 className="text-3xl font-semibold">Project board</h1>
          </div>
          <button className="rounded-lg bg-[#5b57d9] px-4 py-2 text-sm font-semibold text-white shadow-sm">+ Add task</button>
        </div>

        <div className="grid grid-cols-3 gap-5">
          {visibleColumns.map((column) => (
            <div
              key={column.id}
              onDragOver={(event) => event.preventDefault()}
              onDrop={() => moveTask(column.id)}
              className="min-h-[520px] rounded-xl bg-[#eef0f3] p-3"
            >
              <div className="mb-3 flex items-center justify-between px-1">
                <h2 className="text-sm font-semibold">{column.title} <span className="ml-1 text-[#969ba4]">{column.tasks.length}</span></h2>
                <button aria-label={`More options for ${column.title}`} className="text-[#8a9099]">•••</button>
              </div>
              <div className="space-y-3">
                {column.tasks.map((task) => (
                  <article
                    draggable
                    onDragStart={() => setDragged({ taskId: task.id, from: column.id })}
                    key={task.id}
                    className="cursor-grab rounded-lg border border-[#e1e3e8] bg-white p-4 shadow-[0_1px_2px_rgba(20,20,30,.05)] active:cursor-grabbing"
                  >
                    <div className="mb-3 flex items-center justify-between">
                      <span className="text-xs font-semibold text-[#777d87]">{task.key}</span>
                      <span className={`size-2 rounded-full ${task.priority === "High" ? "bg-[#e45c61]" : task.priority === "Medium" ? "bg-[#daa34a]" : "bg-[#70a7dc]"}`} />
                    </div>
                    <h3 className="text-sm font-semibold leading-5">{task.title}</h3>
                    <div className="mt-4 flex items-center justify-between text-xs text-[#9499a3]">
                      <span>◷ Dec 28</span>
                      <div className="size-6 rounded-full bg-[#ececf0] text-center leading-6">A</div>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
