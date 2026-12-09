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
export default async function Dashboard() {
  const session = await auth();
  if (!session?.user?.id) redirect("/login");
  const now = new Date();
  const weekStart = new Date(now);
  weekStart.setDate(weekStart.getDate() - 6);
  weekStart.setHours(0, 0, 0, 0);
  const recentWindow = new Date(now);
  recentWindow.setDate(recentWindow.getDate() - 30);
  const [user, subjects, subjectCount, flashcardsDue, studySessions, planTasks] =
    await Promise.all([
      prisma.user.findUnique({
        where: { id: session.user.id },
        select: { name: true },
      }),
      prisma.subject.findMany({
        where: { userId: session.user.id, deletedAt: null },
        include: { chapters: { include: { topics: true } } },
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
        include: { chapter: { include: { subject: { select: { name: true } } } } },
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
  const weekMinutes = studySessions
    .filter((studySession) => studySession.startedAt >= weekStart)
    .reduce((total, studySession) => total + studySession.durationMinutes, 0);
  const studiedDays = new Set(
    studySessions.map((studySession) =>
      studySession.startedAt.toISOString().slice(0, 10),
    ),
  );
  const today = new Date();
  today.setUTCHours(0, 0, 0, 0);
  if (!studiedDays.has(today.toISOString().slice(0, 10))) {
    today.setUTCDate(today.getUTCDate() - 1);
  }
  let streak = 0;
  while (studiedDays.has(today.toISOString().slice(0, 10))) {
    streak += 1;
    today.setUTCDate(today.getUTCDate() - 1);
  }
  const firstName = user?.name?.split(" ")[0] || "there";
  return (
    <AppShell>
      <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="text-sm text-muted">
            {new Intl.DateTimeFormat("en", {
              weekday: "long",
              month: "long",
              day: "numeric",
            }).format(new Date())}
          </p>
          <h1 className="mt-2 text-3xl font-semibold tracking-tight">
            Welcome back, {firstName}.
          </h1>
          <p className="mt-2 text-sm text-muted">
            {subjects.length
              ? "Let’s make today count, one focused session at a time."
              : "Start by adding your first subject. Your plan can grow as you go."}
          </p>
        </div>
        <Link
          href="/subjects"
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-brand px-4 py-3 text-sm font-semibold text-white hover:bg-brand-dark"
        >
          {subjects.length ? "Manage subjects" : "Add your first subject"}
          <ArrowRight size={16} />
        </Link>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          label="Active subjects"
          value={String(subjectCount)}
          detail={`${subjects.reduce((total, subject) => total + subject.chapters.length, 0)} chapters across your courses`}
          Icon={BookOpen}
        />
        <StatCard
          label="Flashcards due"
          value={String(flashcardsDue)}
          detail="Ready for a quick review"
          Icon={Brain}
        />
        <StatCard
          label="Study time this week"
          value={`${weekMinutes} min`}
          detail="Recorded study sessions · last 7 days"
          Icon={Clock3}
        />
        <StatCard
          label="Study streak"
          value={`${streak} ${streak === 1 ? "day" : "days"}`}
          detail="Based on your recorded sessions"
          Icon={Flame}
        />
      </div>
      <div className="mt-7 grid gap-6 xl:grid-cols-[1.45fr_1fr]">
        <section className="rounded-2xl border border-black/5 bg-white p-5 shadow-soft sm:p-7">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <h2 className="font-semibold">Your study tasks</h2>
              <p className="mt-1 text-xs text-muted">
                Saved tasks from your revision plans.
              </p>
            </div>
            <span className="rounded-full bg-brand-soft px-3 py-1 text-xs font-medium text-brand-dark">
              {planTasks.length} upcoming {planTasks.length === 1 ? "task" : "tasks"}
            </span>
          </div>
          <TaskList initialTasks={dashboardTasks} />
        </section>
        <section className="rounded-2xl border border-black/5 bg-white p-5 shadow-soft sm:p-7">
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
                  <div key={s.id}>
                    <div className="mb-2 flex justify-between text-sm">
                      <span className="font-medium">{s.name}</span>
                      <span className="text-muted">{mastery}%</span>
                    </div>
                    <ProgressBar value={mastery} />
                    <p className="mt-1.5 text-xs text-muted">
                      {s.chapters.length} chapters · {topics.length} topics
                    </p>
                  </div>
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
