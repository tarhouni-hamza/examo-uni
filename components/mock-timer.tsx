"use client";
import { useCallback, useEffect, useState } from "react";
import { Clock3, Pause, Play, RotateCcw } from "lucide-react";
export function MockTimer({
  minutes = 30,
  saveOnComplete = false,
}: {
  minutes?: number;
  saveOnComplete?: boolean;
}) {
  const [seconds, setSeconds] = useState(minutes * 60),
    [running, setRunning] = useState(false),
    [saved, setSaved] = useState(false),
    [saving, setSaving] = useState(false),
    [error, setError] = useState("");
  useEffect(() => {
    if (!running || seconds <= 0) return;
    const timer = setInterval(
      () => setSeconds((s) => Math.max(0, s - 1)),
      1000,
    );
    return () => clearInterval(timer);
  }, [running, seconds]);
  const saveCompletedSession = useCallback(async () => {
    if (!saveOnComplete || saved || saving) return;
    setSaving(true);
    setError("");
    try {
      const response = await fetch("/api/study-sessions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ durationMinutes: minutes }),
      });
      if (!response.ok) throw new Error("Could not save your study session.");
      setSaved(true);
    } catch {
      setError(
        "Your session is complete, but it could not be saved. Try again.",
      );
    } finally {
      setSaving(false);
    }
  }, [saveOnComplete, saved, saving, minutes]);
  useEffect(() => {
    if (seconds === 0 && running) {
      setRunning(false);
      void saveCompletedSession();
    }
  }, [seconds, running, saveCompletedSession]);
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
          onClick={() => {
            setRunning(!running);
          }}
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
            setSaved(false);
            setError("");
          }}
          aria-label="Reset timer"
          className="rounded-xl border border-black/10 p-3"
        >
          <RotateCcw size={17} />
        </button>
      </div>
      {saveOnComplete && error && (
        <div className="mt-4 text-center">
          <p role="alert" className="text-sm text-red-700">
            {error}
          </p>
          <button
            type="button"
            disabled={saving}
            onClick={() => void saveCompletedSession()}
            className="mt-2 text-sm font-semibold text-brand"
          >
            {saving ? "Saving…" : "Save session"}
          </button>
        </div>
      )}
      {saveOnComplete && saved && (
        <p
          role="status"
          className="mt-4 text-center text-sm font-medium text-brand-dark"
        >
          Study session saved to your progress.
        </p>
      )}
      <p className="mt-5 text-center text-xs text-muted">
        {saveOnComplete
          ? "Your completed focus session is added to your study history."
          : "Use this timer to keep a timed practice session on track."}
      </p>
    </div>
  );
}
