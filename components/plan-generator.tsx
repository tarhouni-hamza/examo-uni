"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { CalendarPlus, LoaderCircle } from "lucide-react";

export function PlanGenerator({ subjectId }: { subjectId: string }) {
  const router = useRouter();
  const [minutes, setMinutes] = useState(120);
  const [pending, setPending] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  async function generate() {
    setPending(true);
    setError("");
    setMessage("");
    try {
      const response = await fetch("/api/study-plan", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ subjectId, availableMinutesPerDay: minutes }),
      });
      const payload = await response.json();
      if (!response.ok)
        throw new Error(payload.error || "Could not create the study plan.");
      const count = payload.plan.tasks.length;
      setMessage(
        `${count} study ${count === 1 ? "task" : "tasks"} added to your dashboard.`,
      );
      router.refresh();
    } catch (cause) {
      setError(
        cause instanceof Error
          ? cause.message
          : "Could not create the study plan.",
      );
    } finally {
      setPending(false);
    }
  }
  return (
    <div className="rounded-2xl border border-black/5 bg-white p-5">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2 className="font-semibold">Build a revision plan</h2>
          <p className="mt-1 text-xs text-muted">
            Schedule your topics before the exam. You can create another plan
            any time.
          </p>
        </div>
        <div className="flex gap-2">
          <label className="sr-only" htmlFor="daily-study-time">
            Daily study time
          </label>
          <select
            id="daily-study-time"
            value={minutes}
            onChange={(event) => setMinutes(Number(event.target.value))}
            className="rounded-xl border border-black/10 px-3 py-2 text-sm"
          >
            {[30, 45, 60, 90, 120, 150, 180, 240, 300].map((value) => (
              <option key={value} value={value}>
                {value} min/day
              </option>
            ))}
          </select>
          <button
            type="button"
            disabled={pending}
            onClick={() => void generate()}
            className="inline-flex items-center gap-2 rounded-xl bg-brand px-4 py-2 text-sm font-semibold text-white disabled:opacity-60"
          >
            {pending ? (
              <LoaderCircle size={15} className="animate-spin" />
            ) : (
              <CalendarPlus size={15} />
            )}
            {pending ? "Building…" : "Create plan"}
          </button>
        </div>
      </div>
      {error && (
        <p role="alert" className="mt-3 text-sm text-red-700">
          {error}
        </p>
      )}
      {message && (
        <p role="status" className="mt-3 text-sm text-brand-dark">
          {message}
        </p>
      )}
    </div>
  );
}
