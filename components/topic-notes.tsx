"use client";

import { useEffect, useRef, useState } from "react";
import { messages, type Locale } from "@/lib/i18n";

type SaveState = "saved" | "unsaved" | "saving" | "failed";

export function TopicNotes({
  topicId,
  topicTitle,
  initialContent,
  locale,
}: {
  topicId: string;
  topicTitle: string;
  initialContent: string;
  locale: Locale;
}) {
  const copy = messages[locale];
  const [content, setContent] = useState(initialContent);
  const [saveState, setSaveState] = useState<SaveState>("saved");
  const contentRef = useRef(initialContent);
  const revisionRef = useRef(0);
  const savedRevisionRef = useRef(0);
  const inFlightRef = useRef(false);
  const failedRef = useRef(false);
  const saveRef = useRef<() => Promise<void>>(async () => {});

  saveRef.current = async () => {
    if (inFlightRef.current || savedRevisionRef.current >= revisionRef.current)
      return;

    inFlightRef.current = true;
    failedRef.current = false;
    setSaveState("saving");
    try {
      while (savedRevisionRef.current < revisionRef.current) {
        const revision = revisionRef.current;
        const value = contentRef.current;
        const response = await fetch(`/api/topics/${topicId}/note`, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ content: value }),
        });
        if (!response.ok) throw new Error("Note save failed");
        savedRevisionRef.current = revision;
      }
      setSaveState("saved");
    } catch {
      failedRef.current = true;
      setSaveState("failed");
    } finally {
      inFlightRef.current = false;
      if (
        !failedRef.current &&
        savedRevisionRef.current < revisionRef.current
      ) {
        window.setTimeout(() => void saveRef.current(), 0);
      }
    }
  };

  useEffect(() => {
    if (savedRevisionRef.current >= revisionRef.current) return;
    const timeout = window.setTimeout(() => void saveRef.current(), 800);
    return () => window.clearTimeout(timeout);
  }, [content, topicId]);

  function updateContent(value: string) {
    contentRef.current = value;
    revisionRef.current += 1;
    failedRef.current = false;
    setContent(value);
    setSaveState("unsaved");
  }

  const statusText =
    saveState === "saving"
      ? copy.notesSaving
      : saveState === "unsaved"
        ? copy.notesUnsaved
        : saveState === "failed"
          ? copy.notesFailed
          : copy.notesSaved;

  return (
    <details
      dir={locale === "ar" ? "rtl" : "ltr"}
      className="mt-4 rounded-xl border border-black/5 bg-paper/70 p-3"
    >
      <summary className="cursor-pointer rounded-md text-sm font-medium text-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand">
        {copy.studyNotes}
      </summary>
      <label className="mt-3 block">
        <span className="sr-only">
          {copy.studyNotes}: {topicTitle}
        </span>
        <textarea
          value={content}
          onChange={(event) => updateContent(event.target.value)}
          onBlur={() => void saveRef.current()}
          maxLength={50_000}
          rows={4}
          placeholder={copy.notesPlaceholder}
          className="w-full resize-y rounded-xl border border-black/10 bg-white p-3 text-sm leading-6 text-ink placeholder:text-muted focus:border-brand"
        />
      </label>
      <div className="mt-2 flex min-h-6 items-center justify-between gap-3 text-xs">
        <p
          role="status"
          aria-live="polite"
          className={saveState === "failed" ? "text-red-700" : "text-muted"}
        >
          {statusText}
        </p>
        {saveState === "failed" && (
          <button
            type="button"
            onClick={() => {
              failedRef.current = false;
              void saveRef.current();
            }}
            className="rounded-md px-2 py-1 font-semibold text-brand-dark underline underline-offset-2 focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand"
          >
            {copy.retry}
          </button>
        )}
      </div>
    </details>
  );
}
