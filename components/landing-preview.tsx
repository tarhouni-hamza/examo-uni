"use client";

import { useState } from "react";
import {
  BookOpen,
  Brain,
  CalendarDays,
  Check,
  Clock3,
  Layers3,
  Sparkles,
} from "lucide-react";

const views = {
  Plan: {
    icon: CalendarDays,
    title: "A steady week starts here",
    chart: "Planned study time",
    heights: [34, 68, 46, 82, 54, 25, 42],
    tasks: [
      ["Biology", "Review cell structure", "25 min"],
      ["Statistics", "Practice probability", "30 min"],
    ],
    next: "Add one course. Build from there.",
    action: "Start with what you have",
  },
  Practice: {
    icon: Brain,
    title: "Practice what you remember",
    chart: "Recall sessions",
    heights: [24, 56, 38, 74, 48, 30, 62],
    tasks: [
      ["Biology", "Test cell structure recall", "12 cards"],
      ["Statistics", "Review probability errors", "8 questions"],
    ],
    next: "Short sessions make it easier to begin.",
    action: "Review a little today",
  },
  Progress: {
    icon: Layers3,
    title: "Notice the progress you make",
    chart: "Study activity",
    heights: [20, 44, 58, 43, 72, 39, 64],
    tasks: [
      ["Biology", "Cell structure", "In progress"],
      ["Statistics", "Probability basics", "In progress"],
    ],
    next: "Your workspace grows with your routine.",
    action: "Keep your next step clear",
  },
} as const;

type ViewName = keyof typeof views;
const weekdays = ["M", "T", "W", "T", "F", "S", "S"];

export default function LandingPreview() {
  const [activeView, setActiveView] = useState<ViewName>("Plan");
  const view = views[activeView];
  const ViewIcon = view.icon;

  return (
    <div className="relative mx-auto w-full max-w-[600px] landing-float lg:ml-auto">
      <div
        aria-hidden="true"
        className="absolute -inset-8 rounded-[40px] bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-brand/15 via-brand-soft/40 to-transparent blur-2xl"
      />
      <div className="relative overflow-hidden rounded-[26px] border border-black/[.07] bg-white p-3 shadow-lift sm:rounded-[30px] sm:p-4">
        <div className="flex items-center justify-between border-b border-black/5 px-2 pb-3 sm:px-3">
          <div className="flex items-center gap-2.5">
            <span className="grid h-8 w-8 place-items-center rounded-xl bg-brand-soft text-brand">
              <Layers3 size={16} aria-hidden="true" />
            </span>
            <div>
              <p className="text-xs font-semibold text-ink">Your workspace</p>
              <p className="mt-0.5 text-[11px] text-muted">Study overview</p>
            </div>
          </div>
          <span className="rounded-full bg-paper px-2.5 py-1 text-[10px] font-medium text-muted">
            Interactive preview
          </span>
        </div>

        <div className="p-2 pt-4 sm:p-3 sm:pt-5">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="text-xs text-muted">{view.title}</p>
              <h2 className="mt-1 text-xl font-semibold tracking-tight text-ink sm:text-2xl">
                Your study, in focus.
              </h2>
            </div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-soft px-3 py-1.5 text-[11px] font-semibold text-brand-dark">
              <Sparkles size={13} aria-hidden="true" /> Your own data
            </span>
          </div>

          <div
            className="mt-4 flex w-fit gap-1 rounded-xl bg-paper p-1"
            role="group"
            aria-label="Preview study tools"
          >
            {(Object.keys(views) as ViewName[]).map((name) => (
              <button
                key={name}
                type="button"
                aria-pressed={activeView === name}
                onClick={() => setActiveView(name)}
                className={`min-h-9 rounded-lg px-3 text-xs font-semibold transition-all focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand ${activeView === name ? "bg-white text-brand shadow-sm" : "text-muted hover:text-ink"}`}
              >
                {name}
              </button>
            ))}
          </div>

          <div className="mt-3 grid gap-3 sm:grid-cols-[1.2fr_.8fr]">
            <section
              className="rounded-2xl border border-black/5 bg-paper p-4"
              aria-live="polite"
              aria-label={`${activeView} preview`}
            >
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-xs font-semibold text-ink">
                    {view.chart}
                  </h3>
                  <p className="mt-1 text-[11px] text-muted">
                    A sample weekly view
                  </p>
                </div>
                <ViewIcon size={16} className="text-brand" aria-hidden="true" />
              </div>
              <div
                className="mt-4 flex h-24 items-end justify-between gap-2"
                aria-hidden="true"
              >
                {weekdays.map((day, index) => (
                  <div
                    key={`${day}-${index}`}
                    className="flex h-full flex-1 flex-col items-center justify-end gap-2"
                  >
                    <div className="flex h-full w-full items-end justify-center rounded-md bg-brand-soft/70 p-1">
                      <div
                        className="w-full max-w-5 rounded-sm bg-brand/80 transition-[height] duration-500"
                        style={{ height: `${view.heights[index]}%` }}
                      />
                    </div>
                    <span className="text-[10px] font-medium text-muted">
                      {day}
                    </span>
                  </div>
                ))}
              </div>
            </section>

            <section className="flex flex-col justify-between rounded-2xl bg-[#173d36] p-4 text-white">
              <div>
                <span className="grid h-9 w-9 place-items-center rounded-xl bg-white/10 text-[#c4eadb]">
                  <BookOpen size={17} aria-hidden="true" />
                </span>
                <p className="mt-4 text-[11px] font-medium text-white/65">
                  A useful next step
                </p>
                <h3 className="mt-1 text-sm font-semibold leading-5">
                  {view.next}
                </h3>
              </div>
              <div className="mt-5 flex items-center gap-2 text-[11px] font-semibold text-[#c4eadb]">
                <span className="grid h-5 w-5 place-items-center rounded-full bg-white/10">
                  <Check size={12} aria-hidden="true" />
                </span>
                {view.action}
              </div>
            </section>
          </div>

          <section className="mt-3 rounded-2xl border border-black/5 p-4">
            <div className="flex items-center justify-between gap-2">
              <div>
                <h3 className="text-xs font-semibold text-ink">
                  Example study tasks
                </h3>
                <p className="mt-1 text-[11px] text-muted">
                  Sample content · replace with yours
                </p>
              </div>
              <span className="inline-flex items-center gap-1 text-[11px] font-medium text-muted">
                <Clock3 size={13} aria-hidden="true" /> This week
              </span>
            </div>
            <div className="mt-3 space-y-2" aria-live="polite">
              {view.tasks.map(([subject, task, time]) => (
                <div
                  key={task}
                  className="flex items-center gap-3 rounded-xl bg-paper px-3 py-2.5"
                >
                  <span className="grid h-7 w-7 shrink-0 place-items-center rounded-lg bg-white text-brand shadow-sm">
                    <Check size={14} aria-hidden="true" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-xs font-semibold text-ink">
                      {task}
                    </p>
                    <p className="mt-0.5 truncate text-[10px] text-muted">
                      {subject}
                    </p>
                  </div>
                  <span className="shrink-0 text-[10px] font-medium text-muted">
                    {time}
                  </span>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
      <p className="relative mt-3 text-center text-xs text-muted">
        Example interface · your account starts with your own empty workspace
      </p>
    </div>
  );
}
