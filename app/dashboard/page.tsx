import { AppShell } from "@/components/app-shell";
import { StatCard } from "@/components/stat-card";
import { ProgressBar } from "@/components/progress-bar";
import { TaskList, type DashboardTask } from "@/components/task-list";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import { redirect } from "next/navigation";
import {
  BookOpen,
  Brain,
  Flame,
  Clock3,
  ArrowRight,
  AlertCircle,
} from "lucide-react";
import Link from "next/link";

function dayKeyInZone(date: Date, timeZone: string) {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(date);
  const part = (type: string) =>
    parts.find((item) => item.type === type)?.value ?? "00";
  return `${part("year")}-${part("month")}-${part("day")}`;
}

export default async function Dashboard() {
  const session = await auth();
  if (!session?.user?.id) redirect("/login");
  const now = new Date();
  const recentWindow = new Date(now);
  recentWindow.setDate(recentWindow.getDate() - 30);
  const [
    user,
    subjects,
    subjectCount,
    flashcardsDue,
    studySessions,
    planTasks,
  ] = await Promise.all([
    prisma.user.findUnique({
      where: { id: session.user.id },
      select: { name: true, profile: { select: { timezone: true } } },
    }),
    prisma.subject.findMany({
      where: { userId: session.user.id, deletedAt: null },
      include: { chapters: { include: { topics: true } } },
      orderBy: { createdAt: "asc" },
      take: 5,
    }),
    prisma.subject.count({
      where: { userId: session.user.id, deletedAt: null },
    }),
    prisma.flashcard.count({
      where: { userId: session.user.id, dueAt: { lte: new Date() } },
    }),
    prisma.studySession.findMany({
      where: { userId: session.user.id, startedAt: { gte: recentWindow } },
      select: { startedAt: true, durationMinutes: true },
    }),
    prisma.studyTask.findMany({
      where: { plan: { userId: session.user.id }, status: "TODO" },
      include: {
        chapter: { include: { subject: { select: { name: true } } } },
      },
      orderBy: [{ scheduledFor: "asc" }, { priority: "asc" }],
      take: 3,
    }),
  ]);
  const dashboardTasks: DashboardTask[] = planTasks.map((task) => ({
    id: task.id,
    title: task.title,
    subject: task.chapter?.subject.name ?? "Independent study",
    durationMinutes: task.durationMinutes,
    completed: false,
  }));
  const timezone = user?.profile?.timezone || "Africa/Tunis";
  const todayKey = dayKeyInZone(now, timezone);
  const weekStartDate = new Date(`${todayKey}T00:00:00.000Z`);
  weekStartDate.setUTCDate(weekStartDate.getUTCDate() - 6);
  const weekStartKey = weekStartDate.toISOString().slice(0, 10);
  const minutesByDay = new Map<string, number>();
  studySessions.forEach((studySession) => {
    const key = dayKeyInZone(studySession.startedAt, timezone);
    minutesByDay.set(
      key,
      (minutesByDay.get(key) ?? 0) + studySession.durationMinutes,
    );
  });
  const weekMinutes = [...minutesByDay.entries()]
    .filter(([key]) => key >= weekStartKey && key <= todayKey)
    .reduce((total, [, minutes]) => total + minutes, 0);
  const weeklyActivity = Array.from({ length: 7 }, (_, index) => {
    const date = new Date(weekStartDate);
    date.setUTCDate(date.getUTCDate() + index);
    const key = date.toISOString().slice(0, 10);
    return {
      label: new Intl.DateTimeFormat("en", {
        weekday: "short",
        timeZone: "UTC",
      }).format(date),
      minutes: minutesByDay.get(key) ?? 0,
    };
  });
  const activeDays = weeklyActivity.filter((day) => day.minutes > 0).length;
  const maxDailyMinutes = Math.max(30, ...weeklyActivity.map((d) => d.minutes));
  const studiedDays = new Set(
    studySessions.map((studySession) =>
      dayKeyInZone(studySession.startedAt, timezone),
    ),
  );
  const streakDate = new Date(`${todayKey}T00:00:00.000Z`);
  if (!studiedDays.has(todayKey)) {
    streakDate.setUTCDate(streakDate.getUTCDate() - 1);
  }
  let streak = 0;
  while (studiedDays.has(streakDate.toISOString().slice(0, 10))) {
    streak += 1;
    streakDate.setUTCDate(streakDate.getUTCDate() - 1);
  }
  const firstName = user?.name?.split(" ")[0] || "there";
  return (
    <AppShell>
      <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div className="max-w-2xl">
          <p className="text-sm text-muted">
            {new Intl.DateTimeFormat("en", {
              weekday: "long",
              month: "long",
              day: "numeric",
              timeZone: timezone,
            }).format(now)}
          </p>
          <h1 className="mt-2 text-3xl font-semibold tracking-[-.04em] sm:text-4xl">
            Welcome back, {firstName}.
          </h1>
          <p className="mt-2 text-sm leading-6 text-muted sm:text-base">
            {subjects.length
              ? "Let’s make today count, one focused session at a time."
              : "Start by adding your first subject. Your plan can grow as you go."}
          </p>
        </div>
        <div className="flex flex-col gap-2 sm:flex-row">
          {subjects.length > 0 && (
            <Link
              href="/study-session"
              className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-brand px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-brand-dark focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
            >
              Start a 25-minute session <ArrowRight size={16} />
            </Link>
          )}
          <Link
            href="/subjects"
            className={`inline-flex min-h-11 items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand ${subjects.length > 0 ? "border border-black/10 bg-white text-ink hover:bg-paper" : "bg-brand text-white hover:bg-brand-dark"}`}
          >
            {subjects.length ? "Manage subjects" : "Add your first subject"}
            {subjects.length === 0 && <ArrowRight size={16} />}
          </Link>
        </div>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          label="Active subjects"
          value={String(subjectCount)}
          detail={`${subjects.reduce((total, subject) => total + subject.chapters.length, 0)} chapters across your courses`}
          Icon={BookOpen}
          tone="blue"
        />
        <StatCard
          label="Flashcards due"
          value={String(flashcardsDue)}
          detail="Ready for a quick review"
          Icon={Brain}
          tone="violet"
        />
        <StatCard
          label="Study time this week"
          value={`${weekMinutes} min`}
          detail="Recorded study sessions · last 7 days"
          Icon={Clock3}
          tone="green"
        />
        <StatCard
          label="Study streak"
          value={`${streak} ${streak === 1 ? "day" : "days"}`}
          detail="Based on your recorded sessions"
          Icon={Flame}
          tone="amber"
        />
      </div>
      <section
        aria-labelledby="week-activity-title"
        className="app-card mt-6 overflow-hidden bg-gradient-to-br from-white via-white to-[#f2f5ff] p-5 sm:p-7"
      >
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <h2 id="week-activity-title" className="font-semibold">
              Your week
            </h2>
            <p className="mt-1 text-sm text-muted">
              {activeDays > 0
                ? `${weekMinutes} minutes studied across ${activeDays} of 7 days.`
                : "Start a focused session and your activity will appear here."}
            </p>
          </div>
          <Link
            href="/progress"
            className="inline-flex min-h-10 items-center gap-1 rounded-lg px-2 text-sm font-semibold text-brand transition-colors hover:bg-brand-soft focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand"
          >
            View progress <ArrowRight size={15} />
          </Link>
        </div>
        <ol
          aria-label="Study minutes by day for the last seven days"
          className="mt-6 grid grid-cols-7 gap-2 sm:gap-4"
        >
          {weeklyActivity.map((day, index) => {
            const height = day.minutes
              ? Math.max(10, Math.round((day.minutes / maxDailyMinutes) * 100))
              : 3;
            return (
              <li
                key={`${day.label}-${index}`}
                className="flex min-w-0 flex-col items-center gap-2"
                aria-label={`${day.label}: ${day.minutes} minutes`}
              >
                <span className="text-xs font-medium tabular-nums text-muted">
                  {day.minutes ? `${day.minutes}m` : "–"}
                </span>
                <div
                  className="flex h-32 w-full items-end justify-center rounded-2xl bg-slate-100/80 p-1.5 sm:h-40 sm:p-2"
                  aria-hidden="true"
                >
                  <div
                    className="w-full max-w-10 rounded-t-lg bg-gradient-to-t from-[#3153e8] to-[#75a6ff] shadow-[0_4px_14px_rgba(49,83,232,.2)] transition-[height] duration-500"
                    style={{ height: `${height}%` }}
                  />
                </div>
                <span className="text-xs text-muted">{day.label}</span>
              </li>
            );
          })}
        </ol>
      </section>
      <div className="mt-7 grid gap-6 xl:grid-cols-[1.45fr_1fr]">
        <section className="app-card p-5 sm:p-7">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <h2 className="font-semibold">Your study tasks</h2>
              <p className="mt-1 text-xs text-muted">
                Saved tasks from your revision plans.
              </p>
            </div>
            <span className="rounded-full bg-brand-soft px-3 py-1 text-xs font-medium text-brand-dark">
              {planTasks.length} upcoming{" "}
              {planTasks.length === 1 ? "task" : "tasks"}
            </span>
          </div>
          <TaskList initialTasks={dashboardTasks} />
        </section>
        <section className="app-card p-5 sm:p-7">
          <div className="flex items-center justify-between">
            <h2 className="font-semibold">Subject overview</h2>
            <Link href="/subjects" className="text-xs font-semibold text-brand">
              View all
            </Link>
          </div>
          {subjects.length === 0 ? (
            <div className="mt-8 rounded-2xl bg-paper p-6 text-center">
              <div className="mx-auto grid h-12 w-12 place-items-center rounded-2xl bg-brand-soft text-brand">
                <BookOpen />
              </div>
              <h3 className="mt-4 font-semibold">Your subjects live here</h3>
              <p className="mt-2 text-sm leading-6 text-muted">
                Add a course and break it into chapters when you&apos;re ready.
              </p>
              <Link
                href="/subjects"
                className="mt-4 inline-block text-sm font-semibold text-brand"
              >
                Add a subject <ArrowRight className="ml-1 inline" size={14} />
              </Link>
            </div>
          ) : (
            <div className="mt-5 space-y-5">
              {subjects.map((s) => {
                const topics = s.chapters.flatMap((c) => c.topics);
                const mastery = topics.length
                  ? Math.round(
                      topics.reduce((a, t) => a + t.mastery, 0) / topics.length,
                    )
                  : 0;
                return (
                  <Link
                    key={s.id}
                    href={`/subjects/${s.id}`}
                    className="group block rounded-xl p-2 transition-colors hover:bg-paper focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand"
                  >
                    <div className="mb-2 flex justify-between gap-3 text-sm">
                      <span className="truncate font-medium text-ink group-hover:text-brand-dark">
                        {s.name}
                      </span>
                      <span className="shrink-0 text-muted">{mastery}%</span>
                    </div>
                    <ProgressBar value={mastery} />
                    <p className="mt-1.5 text-xs text-muted">
                      {s.chapters.length} chapters · {topics.length} topics
                    </p>
                  </Link>
                );
              })}
            </div>
          )}
        </section>
      </div>
      <div className="mt-6 grid gap-4 md:grid-cols-2">
        <Link
          href="/practice"
          className="flex items-center gap-4 rounded-2xl border border-black/5 bg-white p-5 hover:border-brand/30"
        >
          <span className="rounded-xl bg-brand-soft p-3 text-brand">
            <Brain />
          </span>
          <span className="flex-1">
            <b className="block text-sm">Practice weak topics</b>
            <small className="mt-1 block text-muted">
              Turn uncertainty into useful feedback.
            </small>
          </span>
          <ArrowRight size={18} className="text-muted" />
        </Link>
        <Link
          href="/progress"
          className="flex items-center gap-4 rounded-2xl border border-black/5 bg-white p-5 hover:border-brand/30"
        >
          <span className="rounded-xl bg-brand-soft p-3 text-brand">
            <AlertCircle />
          </span>
          <span className="flex-1">
            <b className="block text-sm">Check your progress</b>
            <small className="mt-1 block text-muted">
              See coverage, accuracy and consistency.
            </small>
          </span>
          <ArrowRight size={18} className="text-muted" />
        </Link>
      </div>
    </AppShell>
  );
}
