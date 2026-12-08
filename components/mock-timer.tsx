"use client";
import { useEffect, useState } from "react";
import { Clock3, Pause, Play, RotateCcw } from "lucide-react";
export function MockTimer({ minutes = 30 }: { minutes?: number }) {
  const [seconds, setSeconds] = useState(minutes * 60),
    [running, setRunning] = useState(false);
  useEffect(() => {
    if (!running || seconds <= 0) return;
    const timer = setInterval(
      () => setSeconds((s) => Math.max(0, s - 1)),
      1000,
    );
    return () => clearInterval(timer);
  }, [running, seconds]);
  const m = Math.floor(seconds / 60)
      .toString()
      .padStart(2, "0"),
    s = (seconds % 60).toString().padStart(2, "0");
  return (
    <div className="mt-8 max-w-xl rounded-2xl border border-black/5 bg-white p-7">
      <div className="flex items-center gap-2 text-sm text-muted">
        <Clock3 size={17} /> Practice timer
      </div>
      <div className="my-7 text-center font-mono text-6xl font-semibold tracking-tight">
        {m}:{s}
      </div>
      {seconds === 0 && (
        <p
          role="alert"
          className="mb-4 text-center text-sm font-medium text-amber-700"
        >
          Time is up. Review your answers.
        </p>
      )}
      <div className="flex justify-center gap-3">
        <button
          onClick={() => setRunning(!running)}
          disabled={seconds === 0}
          className="flex items-center gap-2 rounded-xl bg-brand px-5 py-3 text-sm font-semibold text-white disabled:opacity-40"
        >
          {running ? <Pause size={16} /> : <Play size={16} />}
          {running ? "Pause" : "Start"}
        </button>
        <button
          onClick={() => {
            setSeconds(minutes * 60);
            setRunning(false);
          }}
          className="rounded-xl border border-black/10 p-3"
        >
          <RotateCcw size={17} />
        </button>
      </div>
      <p className="mt-5 text-center text-xs text-muted">
        Timer runs while this page stays open. It is not yet linked to a saved
        mock-exam attempt.
      </p>
    </div>
  );
}
