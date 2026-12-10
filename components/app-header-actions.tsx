"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { Bell, CheckCircle2, Search, X } from "lucide-react";

const destinations = [
  ["Dashboard", "/dashboard"],
  ["Subjects", "/subjects"],
  ["Practice", "/practice"],
  ["Flashcards", "/flashcards"],
  ["Mock exam", "/mock-exam"],
  ["Past papers", "/past-papers"],
  ["Mistakes", "/mistakes"],
  ["Progress", "/progress"],
  ["Study groups", "/groups"],
  ["Study session", "/study-session"],
  ["Settings", "/settings"],
  ["Plans", "/pricing"],
].map(([label, href]) => ({ label, href }));

type Notice = { label: string; detail: string; href: string };

export function AppHeaderActions({
  subjects,
  notices,
}: {
  subjects: { id: string; name: string }[];
  notices: Notice[];
}) {
  const [panel, setPanel] = useState<"search" | "notifications" | null>(null);
  const [query, setQuery] = useState("");
  const containerRef = useRef<HTMLDivElement>(null);
  const results = useMemo(() => {
    const all = [
      ...destinations,
      ...subjects.map((subject) => ({
        label: subject.name,
        href: `/subjects/${subject.id}`,
      })),
    ];
    const term = query.trim().toLocaleLowerCase();
    return term
      ? all.filter((item) => item.label.toLocaleLowerCase().includes(term))
      : all.slice(0, 6);
  }, [query, subjects]);

  useEffect(() => {
    if (!panel) return;

    function onPointerDown(event: PointerEvent) {
      if (!containerRef.current?.contains(event.target as Node)) setPanel(null);
    }
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setPanel(null);
    }

    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [panel]);

  return (
    <div ref={containerRef} className="relative flex items-center gap-2">
      <button
        type="button"
        aria-label="Search pages and subjects"
        aria-expanded={panel === "search"}
        aria-haspopup="dialog"
        title="Search pages and subjects"
        onClick={() => setPanel(panel === "search" ? null : "search")}
        className="grid h-10 w-10 place-items-center rounded-xl text-muted transition-colors hover:bg-paper hover:text-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand"
      >
        {panel === "search" ? <X size={18} /> : <Search size={18} />}
      </button>
      <button
        type="button"
        aria-label={`Notifications${notices.length ? `, ${notices.length} updates` : ""}`}
        aria-expanded={panel === "notifications"}
        aria-haspopup="dialog"
        title="Study reminders"
        onClick={() =>
          setPanel(panel === "notifications" ? null : "notifications")
        }
        className="relative grid h-10 w-10 place-items-center rounded-xl text-muted transition-colors hover:bg-paper hover:text-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand"
      >
        <Bell size={18} />
        {notices.length > 0 && (
          <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-brand" />
        )}
      </button>

      {panel === "search" && (
        <section
          id="app-search-panel"
          role="dialog"
          aria-label="Search Examo"
          className="absolute right-0 top-12 z-50 w-[min(22rem,calc(100vw-2rem))] rounded-2xl border border-black/10 bg-white p-3 shadow-xl"
        >
          <label className="sr-only" htmlFor="app-search">
            Search Examo
          </label>
          <input
            id="app-search"
            autoFocus
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search pages or subjects…"
            className="w-full rounded-xl border border-black/10 px-3 py-2.5 text-sm"
          />
          <ul aria-live="polite" className="mt-2 max-h-72 overflow-auto">
            {results.length ? (
              results.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={() => setPanel(null)}
                    className="block min-h-11 rounded-lg px-3 py-2.5 text-sm hover:bg-paper focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand"
                  >
                    {item.label}
                  </Link>
                </li>
              ))
            ) : (
              <li className="px-3 py-4 text-sm text-muted">
                No matching page or subject.
              </li>
            )}
          </ul>
        </section>
      )}

      {panel === "notifications" && (
        <section
          id="app-notifications-panel"
          role="dialog"
          aria-label="Study reminders"
          className="absolute right-0 top-12 z-50 w-[min(22rem,calc(100vw-2rem))] rounded-2xl border border-black/10 bg-white p-4 shadow-xl"
        >
          <div className="flex items-center justify-between">
            <h2 className="font-semibold">Study reminders</h2>
            <button
              type="button"
              aria-label="Close notifications"
              onClick={() => setPanel(null)}
              className="rounded-lg p-1.5 text-muted hover:bg-paper"
            >
              <X size={16} />
            </button>
          </div>
          {notices.length ? (
            <ul className="mt-3 divide-y divide-black/5">
              {notices.map((notice) => (
                <li key={`${notice.label}-${notice.href}`}>
                  <Link
                    href={notice.href}
                    onClick={() => setPanel(null)}
                    className="block py-3 hover:text-brand"
                  >
                    <span className="block text-sm font-medium">
                      {notice.label}
                    </span>
                    <span className="mt-1 block text-xs leading-5 text-muted">
                      {notice.detail}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          ) : (
            <div className="py-7 text-center">
              <CheckCircle2 size={25} className="mx-auto text-brand" />
              <p className="mt-2 text-sm font-medium">You’re all caught up</p>
              <p className="mt-1 text-xs text-muted">
                Due reviews and tasks will show here.
              </p>
            </div>
          )}
        </section>
      )}
    </div>
  );
}
