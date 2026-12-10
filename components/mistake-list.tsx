"use client";

import { useState } from "react";
import { Check, LoaderCircle } from "lucide-react";

type Mistake = { id: string; note: string | null; reviewAt: string };

export function MistakeList({
  initialMistakes,
}: {
  initialMistakes: Mistake[];
}) {
  const [mistakes, setMistakes] = useState(initialMistakes);
  const [pendingId, setPendingId] = useState<string | null>(null);
  const [error, setError] = useState("");
  async function resolve(id: string) {
    if (pendingId) return;
    setPendingId(id);
    setError("");
    try {
      const response = await fetch(`/api/mistakes/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ resolved: true }),
      });
      if (!response.ok) throw new Error("Could not update this review.");
      setMistakes((items) => items.filter((item) => item.id !== id));
    } catch {
      setError("Could not save that update. Please try again.");
    } finally {
      setPendingId(null);
    }
  }
  return (
    <div className="mt-8 space-y-3">
      {mistakes.map((mistake) => (
        <article
          key={mistake.id}
          className="flex flex-col gap-3 rounded-2xl border border-black/5 bg-white p-5 sm:flex-row sm:items-center sm:justify-between"
        >
          <div>
            <p className="text-sm">
              {mistake.note || "Mistake saved for review"}
            </p>
            <p className="mt-2 text-xs text-muted">
              Review due {new Date(mistake.reviewAt).toLocaleDateString()}
            </p>
          </div>
          <button
            type="button"
            disabled={pendingId !== null}
            onClick={() => void resolve(mistake.id)}
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl border border-brand/20 px-3 py-2 text-sm font-semibold text-brand hover:bg-brand-soft disabled:opacity-50"
          >
            {pendingId === mistake.id ? (
              <LoaderCircle size={15} className="animate-spin" />
            ) : (
              <Check size={15} />
            )}
            Mark reviewed
          </button>
        </article>
      ))}
      {error && (
        <p role="alert" className="text-sm text-red-700">
          {error}
        </p>
      )}
      {!mistakes.length && (
        <div className="mt-8 rounded-2xl border border-dashed border-black/10 bg-white p-10 text-center">
          <h2 className="font-semibold">No mistakes due for review</h2>
          <p className="mt-2 text-sm text-muted">
            Missed practice questions will appear here until you mark them
            reviewed.
          </p>
        </div>
      )}
    </div>
  );
}
