"use client";
import { useState } from "react";
import { ChevronLeft, ChevronRight, RotateCw } from "lucide-react";
type Card = {
  id: string;
  front: string;
  back: string;
  ease: number;
  intervalDays: number;
  repetitions: number;
};
export function FlashcardReview({ cards }: { cards: Card[] }) {
  const [index, setIndex] = useState(0),
    [flipped, setFlipped] = useState(false);
  const card = cards[index];
  return (
    <div className="mt-8 mx-auto max-w-2xl">
      <div className="mb-3 flex justify-between text-sm text-muted">
        <span>
          Card {index + 1} of {cards.length}
        </span>
        <span>{Math.round(((index + 1) / cards.length) * 100)}% reviewed</span>
      </div>
      <button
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
      <div className="mt-5 flex items-center justify-between">
        <button
          onClick={() => {
            setIndex(Math.max(0, index - 1));
            setFlipped(false);
          }}
          disabled={!index}
          className="rounded-xl border border-black/10 p-3 disabled:opacity-30"
        >
          <ChevronLeft />
        </button>
        <button
          onClick={() => {
            setIndex((index + 1) % cards.length);
            setFlipped(false);
          }}
          className="flex items-center gap-2 rounded-xl bg-brand px-5 py-3 text-sm font-semibold text-white"
        >
          {index === cards.length - 1 ? "Finish" : "Next card"}
          <ChevronRight size={16} />
        </button>
      </div>
      <p className="mt-4 text-center text-xs text-muted">
        Review ratings and automatic scheduling will be enabled when you submit
        your recall feedback.
      </p>
    </div>
  );
}
