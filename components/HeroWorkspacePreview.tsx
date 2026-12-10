"use client";

import { useEffect, useRef, useState } from "react";
import type { PointerEvent as ReactPointerEvent } from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  BookOpen,
  CalendarDays,
  Check,
  CirclePlus,
  Clock3,
  RotateCcw,
} from "lucide-react";

const tasks = [
  {
    id: "bio",
    title: "Review cell membrane transport",
    course: "BIO 204",
    minutes: 25,
  },
  {
    id: "stat",
    title: "Practice conditional probability sets",
    course: "STAT 301",
    minutes: 30,
  },
  {
    id: "cs",
    title: "Summarize lecture 4 & 5 key proofs",
    course: "CS 210",
    minutes: 20,
  },
];

const tabs = ["Overview", "Today's Plan", "Active Recall"] as const;
type PreviewTab = (typeof tabs)[number];
const tabCopy: Record<PreviewTab, { title: string; description: string }> = {
  Overview: {
    title: "A clear view of your week",
    description: "Your plan, practice, and progress in one place.",
  },
  "Today's Plan": {
    title: "Today's focused sessions",
    description: "A realistic set of tasks for your study day.",
  },
  "Active Recall": {
    title: "Practice what you remember",
    description: "Work through questions from your own course notes.",
  },
};

const baseActivity = [28, 43, 35, 52, 39, 24, 31];
const weekdayLabels = ["M", "T", "W", "T", "F", "S", "S"];

export default function HeroWorkspacePreview() {
  const cardRef = useRef<HTMLDivElement>(null);
  const [activeTab, setActiveTab] = useState<PreviewTab>("Overview");
  const [completed, setCompleted] = useState<string[]>([]);
  const [todayIndex, setTodayIndex] = useState(2);
  const completedCount = completed.length;

  useEffect(() => {
    const day = new Date().getDay();
    setTodayIndex(day === 0 ? 6 : day - 1);
  }, []);

  function toggleTask(id: string) {
    setCompleted((current) =>
      current.includes(id)
        ? current.filter((taskId) => taskId !== id)
        : [...current, id],
    );
  }

  function handlePointerMove(event: ReactPointerEvent<HTMLElement>) {
    if (event.pointerType !== "mouse" || !cardRef.current) return;
    const bounds = cardRef.current.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width;
    const y = (event.clientY - bounds.top) / bounds.height;
    cardRef.current.style.setProperty("--tilt-x", `${(0.5 - y) * 7}deg`);
    cardRef.current.style.setProperty("--tilt-y", `${(x - 0.5) * 9}deg`);
    cardRef.current.style.setProperty("--glare-x", `${x * 100}%`);
    cardRef.current.style.setProperty("--glare-y", `${y * 100}%`);
  }

  function resetPointerTilt() {
    if (!cardRef.current) return;
    cardRef.current.style.setProperty("--tilt-x", "0deg");
    cardRef.current.style.setProperty("--tilt-y", "0deg");
    cardRef.current.style.setProperty("--glare-x", "50%");
    cardRef.current.style.setProperty("--glare-y", "50%");
  }

  const view = tabCopy[activeTab];

  return (
    <div className="landing-float relative mx-auto w-full max-w-[620px] lg:ml-auto [perspective:1400px]">
      <div
        aria-hidden="true"
        className="landing-device-glow absolute -inset-8 top-4 rounded-full"
      />
      <div
        ref={cardRef}
        onPointerMove={handlePointerMove}
        onPointerLeave={resetPointerTilt}
        className="landing-tilt-card landing-device-frame relative mx-auto w-full rounded-[24px] p-2.5 sm:rounded-[30px] sm:p-3"
      >
        <section
          aria-label="Interactive Examo workspace preview"
          className="relative mx-auto w-full rounded-[16px] bg-white p-3 shadow-inner sm:rounded-[20px] sm:p-5"
        >
          <header className="flex flex-wrap items-center justify-between gap-3 border-b border-emerald-950/5 pb-4">
            <div className="flex items-center gap-3">
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-emerald-50 text-emerald-900">
                <BookOpen size={19} aria-hidden="true" />
              </span>
              <div>
                <p className="text-sm font-semibold text-emerald-950">
                  My study space
                </p>
                <p className="mt-0.5 text-xs font-medium text-emerald-900/50">
                  Fall Semester · Week 6
                </p>
              </div>
            </div>
            <div
              className="flex items-center gap-1 rounded-xl bg-[#F6F8F7] p-1"
              role="group"
              aria-label="Preview sections"
            >
              {tabs.map((tab) => (
                <button
                  key={tab}
                  type="button"
                  aria-pressed={activeTab === tab}
                  onClick={() => setActiveTab(tab)}
                  className={`min-h-9 rounded-lg px-2.5 text-[11px] font-semibold transition duration-200 ease-out active:scale-[0.98] focus-visible:outline focus-visible:outline-2 focus-visible:outline-emerald-800 motion-reduce:transition-none sm:px-3 sm:text-xs ${activeTab === tab ? "bg-white text-emerald-950 shadow-sm" : "text-emerald-900/55 hover:text-emerald-950"}`}
                >
                  {tab}
                </button>
              ))}
            </div>
          </header>

          <div className="landing-tilt-layer pt-5" aria-live="polite">
            <div className="flex flex-wrap items-end justify-between gap-3">
              <div>
                <p className="text-xs font-medium uppercase tracking-wider text-emerald-900/50">
                  {activeTab}
                </p>
                <h2 className="mt-1 text-lg font-semibold tracking-tight text-emerald-950 sm:text-xl">
                  {view.title}
                </h2>
                <p className="mt-1 text-xs leading-5 text-emerald-900/60">
                  {view.description}
                </p>
              </div>
              <p
                className="inline-flex items-center gap-1.5 rounded-full bg-amber-50 px-3 py-1.5 text-xs font-semibold tabular-nums text-amber-700"
                role="status"
                aria-live="polite"
              >
                <Check size={14} aria-hidden="true" /> {completedCount}/3
                completed
              </p>
            </div>

            <ul className="mt-4 space-y-2" aria-label="Study task checklist">
              {tasks.map((task) => {
                const isComplete = completed.includes(task.id);
                return (
                  <li key={task.id}>
                    <label
                      className={`group flex min-h-[62px] cursor-pointer items-center gap-3 rounded-xl bg-[#F6F8F7] px-3 py-2.5 ring-1 ring-emerald-950/5 transition duration-200 ease-out hover:-translate-y-0.5 hover:bg-white hover:ring-emerald-900/15 active:scale-[0.99] motion-reduce:transition-none sm:px-4 ${isComplete ? "bg-amber-50/60" : ""}`}
                    >
                      <input
                        type="checkbox"
                        checked={isComplete}
                        onChange={() => toggleTask(task.id)}
                        aria-label={`${isComplete ? "Mark incomplete" : "Mark complete"}: ${task.title}`}
                        className="h-4 w-4 shrink-0 cursor-pointer accent-amber-600 transition duration-200 ease-out focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-800 motion-reduce:transition-none"
                      />
                      <span className="min-w-0 flex-1">
                        <span
                          className={`relative block truncate text-xs font-semibold text-emerald-950 transition-colors duration-200 ease-out after:absolute after:left-0 after:top-1/2 after:h-px after:w-full after:origin-left after:bg-amber-600 after:transition-transform after:duration-200 after:ease-out after:content-[''] motion-reduce:after:transition-none sm:text-sm ${isComplete ? "text-emerald-900/45 after:scale-x-100" : "after:scale-x-0"}`}
                        >
                          {task.title}
                        </span>
                        <span className="mt-1 block text-[10px] font-medium uppercase tracking-wider text-emerald-900/50">
                          {task.course}
                        </span>
                      </span>
                      <span className="inline-flex shrink-0 items-center gap-1 text-xs font-medium tabular-nums text-emerald-900/55">
                        <Clock3 size={13} aria-hidden="true" /> {task.minutes}{" "}
                        min
                      </span>
                    </label>
                  </li>
                );
              })}
            </ul>
            {completedCount === tasks.length && (
              <p
                className="mt-3 rounded-xl bg-emerald-50 px-3 py-2 text-xs font-medium text-emerald-900"
                role="status"
              >
                Nice work — that&apos;s{" "}
                {tasks.reduce((total, task) => total + task.minutes, 0)} focused
                minutes. Your turn to make a plan.
              </p>
            )}
          </div>

          <div className="landing-tilt-layer mt-4 grid items-stretch gap-3 sm:grid-cols-2">
            <section
              className="flex min-h-[174px] flex-col rounded-xl bg-[#F6F8F7] p-5 ring-1 ring-emerald-950/5"
              aria-label="Weekly Study Activity"
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <h3 className="text-xs font-semibold text-emerald-950">
                    Weekly Study Activity
                  </h3>
                  <p className="mt-1 text-[10px] font-medium uppercase tracking-wider text-emerald-900/50">
                    Hours planned
                  </p>
                </div>
                <CalendarDays
                  size={16}
                  className="text-emerald-900/50"
                  aria-hidden="true"
                />
              </div>
              <div
                role="img"
                className="mt-auto flex h-[88px] items-end justify-between gap-2 pt-4"
                aria-label={`Study activity this week; ${completedCount} of 3 tasks completed today`}
              >
                {weekdayLabels.map((day, index) => {
                  const active = index === todayIndex;
                  const height = Math.min(
                    baseActivity[index] + (active ? completedCount * 10 : 0),
                    92,
                  );
                  return (
                    <div
                      key={`${day}-${index}`}
                      className="flex h-full min-w-0 flex-1 flex-col items-center justify-end gap-1.5"
                    >
                      <div className="flex h-full w-full items-end justify-center rounded-md bg-emerald-900/5 p-1">
                        <div
                          className={`w-full max-w-6 rounded-sm transition-[height,background-color] duration-300 ease-out motion-reduce:transition-none ${active ? "bg-amber-500" : "bg-emerald-800/60"}`}
                          style={{ height: `${height}%` }}
                        />
                      </div>
                      <span
                        className={`text-[10px] font-medium tabular-nums ${active ? "text-amber-700" : "text-emerald-900/50"}`}
                        aria-current={active ? "date" : undefined}
                      >
                        {day}
                      </span>
                    </div>
                  );
                })}
              </div>
            </section>

            <section className="flex min-h-[174px] flex-col rounded-xl bg-[#163A2C] p-5 text-white ring-1 ring-emerald-950/10">
              <div className="flex items-center justify-between">
                <h3 className="text-xs font-semibold">Next exam</h3>
                <RotateCcw
                  size={15}
                  className="text-white/60"
                  aria-hidden="true"
                />
              </div>
              <p className="mt-3 text-sm font-semibold leading-5">
                Add your exam date to see your countdown.
              </p>
              <p className="mt-1 text-xs leading-5 text-white/65">
                Start with one course and build your plan as you go.
              </p>
              <Link
                href="/signup"
                className="mt-auto inline-flex min-h-9 items-center gap-1.5 pt-4 text-xs font-semibold text-emerald-100 transition duration-200 ease-out hover:text-white active:scale-[0.98] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white motion-reduce:transition-none"
              >
                <CirclePlus size={15} aria-hidden="true" /> Add a course{" "}
                <ArrowUpRight size={13} aria-hidden="true" />
              </Link>
            </section>
          </div>
        </section>
      </div>
      <div
        aria-hidden="true"
        className="landing-device-base relative mx-auto -mt-1 h-8 w-[108%] rounded-b-[50%] px-4 pt-2 sm:h-10 sm:pt-2.5"
      >
        <div className="landing-keyboard-grid mx-auto h-4 w-[78%] rounded-md sm:h-5" />
      </div>
    </div>
  );
}
