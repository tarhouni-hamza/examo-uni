"use client";

import { useState } from "react";
import Link from "next/link";
import { Check, Circle, Clock3 } from "lucide-react";

export type DashboardTask = {
  id: string;
  title: string;
  subject: string;
  durationMinutes: number;
  completed: boolean;
};

export function TaskList({ initialTasks }: { initialTasks: DashboardTask[] }) {
  const [tasks, setTasks] = useState(initialTasks);
  const [pendingId, setPendingId] = useState<string | null>(null);
  const [error, setError] = useState("");

  async function toggleTask(task: DashboardTask) {
    if (pendingId) return;
    setPendingId(task.id);
    setError("");

    try {
      const response = await fetch(`/api/study-tasks/${task.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ completed: !task.completed }),
      });
      if (!response.ok) throw new Error("Could not update this task.");
      setTasks((current) =>
        current.map((item) =>
          item.id === task.id ? { ...item, completed: !item.completed } : item,
        ),
      );
    } catch {
      setError("Could not save that change. Please try again.");
    } finally {
      setPendingId(null);
    }
  }

  if (!tasks.length) {
    return (
      <div className="rounded-xl bg-paper px-4 py-5">
        <p className="text-sm text-muted">
          Nothing is scheduled yet. Build a revision plan to turn your subjects
          into manageable study sessions.
        </p>
        <Link
          href="/onboarding"
          className="mt-3 inline-flex min-h-10 items-center rounded-lg font-semibold text-brand hover:text-brand-dark focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand"
        >
          Build a study plan{" "}
          <span aria-hidden="true" className="ml-1">
            →
          </span>
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-1">
      {tasks.map((task) => (
        <button
          key={task.id}
          type="button"
          disabled={pendingId !== null}
          aria-pressed={task.completed}
          onClick={() => void toggleTask(task)}
          className="flex w-full items-center gap-3 rounded-xl px-3 py-3 text-left transition hover:bg-paper disabled:opacity-60"
        >
          <span
            className={`grid h-6 w-6 shrink-0 place-items-center rounded-full border ${task.completed ? "border-brand bg-brand text-white" : "border-black/15 text-transparent"}`}
          >
            {task.completed ? <Check size={14} /> : <Circle size={14} />}
          </span>
          <span className="min-w-0 flex-1">
            <span
              className={`block truncate text-sm font-medium ${task.completed ? "text-muted line-through" : "text-ink"}`}
            >
              {task.title}
            </span>
            <span className="mt-1 block text-xs text-muted">
              {task.subject}
            </span>
          </span>
          <span className="flex items-center gap-1 text-xs text-muted">
            <Clock3 size={13} />
            {task.durationMinutes} min
          </span>
        </button>
      ))}
      {error && (
        <p role="alert" className="px-3 pt-2 text-sm text-red-700">
          {error}
        </p>
      )}
    </div>
  );
}
