"use client";
import { useState } from "react";
import { Check, Circle, Clock3 } from "lucide-react";
const initial = [
  {
    id: 1,
    title: "Review: Linear algebra — eigenvalues",
    subject: "Mathematics",
    time: "25 min",
    done: false,
  },
  {
    id: 2,
    title: "Active recall: circuit analysis",
    subject: "Electrical engineering",
    time: "20 min",
    done: false,
  },
  {
    id: 3,
    title: "Practice: probability problems",
    subject: "Mathematics",
    time: "30 min",
    done: true,
  },
];
export function TaskList() {
  const [tasks, setTasks] = useState(initial);
  return (
    <div className="space-y-1">
      {tasks.map((t) => (
        <button
          key={t.id}
          onClick={() =>
            setTasks((old) =>
              old.map((x) => (x.id === t.id ? { ...x, done: !x.done } : x)),
            )
          }
          className="flex w-full items-center gap-3 rounded-xl px-3 py-3 text-left transition hover:bg-paper"
        >
          <span
            className={`grid h-6 w-6 shrink-0 place-items-center rounded-full border ${t.done ? "border-brand bg-brand text-white" : "border-black/15 text-transparent"}`}
          >
            {t.done ? <Check size={14} /> : <Circle size={14} />}
          </span>
          <span className="min-w-0 flex-1">
            <span
              className={`block truncate text-sm font-medium ${t.done ? "text-muted line-through" : "text-ink"}`}
            >
              {t.title}
            </span>
            <span className="mt-1 block text-xs text-muted">{t.subject}</span>
          </span>
          <span className="flex items-center gap-1 text-xs text-muted">
            <Clock3 size={13} />
            {t.time}
          </span>
        </button>
      ))}
    </div>
  );
}
