"use client";

import { useMemo, useState } from "react";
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
  ["Settings", "/settings"],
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

  return (
    <div className="relative flex items-center gap-2">
      <button
        type="button"
        aria-label="Search pages and subjects"
        aria-expanded={panel === "search"}
        onClick={() => setPanel(panel === "search" ? null : "search")}
        className="rounded-xl p-2.5 text-muted transition hover:bg-paper hover:text-ink"
      >
        {panel === "search" ? <X size={18} /> : <Search size={18} />}
      </button>
      <button
        type="button"
        aria-label={`Notifications${notices.length ? `, ${notices.length} updates` : ""}`}
        aria-expanded={panel === "notifications"}
        onClick={() =>
          setPanel(panel === "notifications" ? null : "notifications")
        }
        className="relative rounded-xl p-2.5 text-muted transition hover:bg-paper hover:text-ink"
      >
        <Bell size={18} />
        {notices.length > 0 && (
          <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-brand" />
        )}
      </button>

      {panel === "search" && (
        <div className="absolute right-0 top-12 z-50 w-[min(22rem,calc(100vw-2rem))] rounded-2xl border border-black/10 bg-white p-3 shadow-xl">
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
          <div className="mt-2 max-h-72 overflow-auto">
            {results.length ? (
              results.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setPanel(null)}
                  className="block rounded-lg px-3 py-2.5 text-sm hover:bg-paper"
                >
                  {item.label}
                </Link>
              ))
            ) : (
              <p className="px-3 py-4 text-sm text-muted">
                No matching page or subject.
              </p>
            )}
          </div>
        </div>
      )}

      {panel === "notifications" && (
        <div className="absolute right-0 top-12 z-50 w-[min(22rem,calc(100vw-2rem))] rounded-2xl border border-black/10 bg-white p-4 shadow-xl">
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
        </div>
      )}
    </div>
  );
}
