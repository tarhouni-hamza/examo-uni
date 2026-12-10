"use client";

import { useState } from "react";
import { CheckCircle2, RotateCw } from "lucide-react";

type Card = {
  id: string;
  front: string;
  back: string;
  ease: number;
  intervalDays: number;
  repetitions: number;
};
const ratings = [
  ["again", "Again"],
  ["hard", "Hard"],
  ["good", "Good"],
  ["easy", "Easy"],
] as const;

export function FlashcardReview({ cards }: { cards: Card[] }) {
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");
  const card = cards[index];

  async function rate(rating: (typeof ratings)[number][0]) {
    if (!card || pending) return;
    setPending(true);
    setError("");
    try {
      const response = await fetch(`/api/flashcards/${card.id}/review`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ rating }),
      });
      const payload = await response.json();
      if (!response.ok)
        throw new Error(payload.error || "Could not save your review.");
      setIndex((current) => current + 1);
      setFlipped(false);
    } catch (cause) {
      setError(
        cause instanceof Error ? cause.message : "Could not save your review.",
      );
    } finally {
      setPending(false);
    }
  }

  if (!card) {
    return (
      <div className="mx-auto mt-8 max-w-2xl rounded-2xl bg-white p-10 text-center shadow-soft">
        <CheckCircle2 className="mx-auto text-brand" size={38} />
        <h2 className="mt-4 text-2xl font-semibold">Review complete</h2>
        <p className="mt-2 text-sm text-muted">
          Your ratings are saved and the next review dates are scheduled.
        </p>
        <p className="mt-1 text-xs text-muted">
          {cards.length} {cards.length === 1 ? "card" : "cards"} reviewed this
          session.
        </p>
      </div>
    );
  }

  return (
    <div className="mx-auto mt-8 max-w-2xl">
      <div className="mb-3 flex justify-between text-sm text-muted">
        <span>
          Card {index + 1} of {cards.length}
        </span>
        <span>{Math.round((index / cards.length) * 100)}% reviewed</span>
      </div>
      <button
        type="button"
        aria-label={flipped ? "Show prompt" : "Reveal answer"}
        onClick={() => setFlipped(!flipped)}
        className="flex min-h-[300px] w-full flex-col items-center justify-center rounded-3xl border border-black/5 bg-white p-10 text-center shadow-soft"
      >
        <span className="text-xs font-bold uppercase tracking-widest text-brand">
          {flipped ? "Answer" : "Recall"}
        </span>
        <span className="mt-6 text-2xl font-medium leading-relaxed">
          {flipped ? card.back : card.front}
        </span>
        <span className="mt-8 flex items-center gap-2 text-xs text-muted">
          <RotateCw size={14} /> Tap to flip
        </span>
      </button>
      {error && (
        <p role="alert" className="mt-3 text-sm text-red-700">
          {error}
        </p>
      )}
      {flipped ? (
        <div className="mt-5">
          <p className="mb-3 text-center text-sm font-medium">
            How well did you recall it?
          </p>
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
            {ratings.map(([value, label]) => (
              <button
                key={value}
                type="button"
                disabled={pending}
                onClick={() => void rate(value)}
                className="rounded-xl border border-black/10 bg-white px-4 py-3 text-sm font-semibold transition hover:border-brand/40 hover:bg-brand-soft disabled:opacity-50"
              >
                {pending ? "Saving…" : label}
              </button>
            ))}
          </div>
          <p className="mt-3 text-center text-xs text-muted">
            Your rating schedules the next review automatically.
          </p>
        </div>
      ) : (
        <p className="mt-4 text-center text-xs text-muted">
          Try to recall the answer before revealing it.
        </p>
      )}
    </div>
  );
}
