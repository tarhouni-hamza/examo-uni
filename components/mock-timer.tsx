"use client";
import { useCallback, useEffect, useState } from "react";
import {
  Clock3,
  Maximize2,
  Minimize2,
  Pause,
  Play,
  RotateCcw,
} from "lucide-react";
import { messages, type Locale } from "@/lib/i18n";
export function MockTimer({
  minutes = 30,
  saveOnComplete = false,
  locale = "en",
}: {
  minutes?: number;
  saveOnComplete?: boolean;
  locale?: Locale;
}) {
  const [seconds, setSeconds] = useState(minutes * 60),
    [running, setRunning] = useState(false),
    [saved, setSaved] = useState(false),
    [saving, setSaving] = useState(false),
    [error, setError] = useState(""),
    [focusMode, setFocusMode] = useState(false);
  const copy = messages[locale];
  useEffect(() => {
    document.documentElement.classList.toggle("focus-mode", focusMode);
    return () => document.documentElement.classList.remove("focus-mode");
  }, [focusMode]);
  useEffect(() => {
    function exitOnEscape(event: KeyboardEvent) {
      if (event.key === "Escape") setFocusMode(false);
    }
    window.addEventListener("keydown", exitOnEscape);
    return () => window.removeEventListener("keydown", exitOnEscape);
  }, []);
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
    <div className="mt-8 max-w-xl rounded-2xl border border-black/5 bg-white p-7 shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2 text-sm text-muted">
          <Clock3 size={17} /> Practice timer
        </div>
        <button
          type="button"
          aria-pressed={focusMode}
          onClick={() => setFocusMode((current) => !current)}
          className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-brand/20 px-3 py-2 text-sm font-semibold text-brand-dark transition-colors hover:bg-brand-soft focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
        >
          {focusMode ? <Minimize2 size={16} /> : <Maximize2 size={16} />}
          {focusMode ? copy.focusOff : copy.focusOn}
        </button>
      </div>
      <p className="mt-2 text-xs text-muted">{copy.focusHint}</p>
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
