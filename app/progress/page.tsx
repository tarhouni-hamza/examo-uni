import { FeaturePage } from "@/components/feature-page";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import { redirect } from "next/navigation";
import { ProgressBar } from "@/components/progress-bar";
import { ProgressInsights } from "@/components/progress-insights";
export default async function Progress() {
  const s = await auth();
  if (!s?.user?.id) redirect("/login");
  const [subjects, sessions, attempts] = await Promise.all([
    prisma.subject.findMany({
      where: { userId: s.user.id, deletedAt: null },
      include: { chapters: { include: { topics: true } } },
    }),
    prisma.studySession.findMany({
      where: { userId: s.user.id },
      select: { startedAt: true, durationMinutes: true },
      orderBy: { startedAt: "desc" },
      take: 5000,
    }),
    prisma.quizAttempt.findMany({
      where: { userId: s.user.id, score: { not: null } },
      select: { score: true, startedAt: true },
      orderBy: { startedAt: "desc" },
      take: 5000,
    }),
  ]);
  const topics = subjects.flatMap((x) => x.chapters.flatMap((c) => c.topics));
  const mastery = topics.length
    ? Math.round(topics.reduce((a, t) => a + t.mastery, 0) / topics.length)
    : 0;
  const minutes = sessions.reduce((a, x) => a + x.durationMinutes, 0);
  const accuracy = attempts.length
    ? Math.round(
        attempts.reduce((a, x) => a + (x.score || 0), 0) / attempts.length,
      )
    : 0;
  const dateKey = (date: Date) =>
    `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
  const daily = Array.from({ length: 7 }, (_, index) => {
    const date = new Date();
    date.setDate(date.getDate() - (6 - index));
    const key = dateKey(date);
    const daySessions = sessions.filter(
      (item) => dateKey(item.startedAt) === key,
    );
    const dayAttempts = attempts.filter(
      (item) => dateKey(item.startedAt) === key,
    );
    return {
      day: new Intl.DateTimeFormat("en", { weekday: "short" }).format(date),
      minutes: daySessions.reduce((sum, item) => sum + item.durationMinutes, 0),
      accuracy: dayAttempts.length
        ? Math.round(
            dayAttempts.reduce((sum, item) => sum + (item.score ?? 0), 0) /
              dayAttempts.length,
          )
        : null,
    };
  });
  const masteryBySubject = subjects.map((subject) => {
    const subjectTopics = subject.chapters.flatMap((chapter) => chapter.topics);
    return {
      subject: subject.name,
      mastery: subjectTopics.length
        ? Math.round(
            subjectTopics.reduce((sum, topic) => sum + topic.mastery, 0) /
              subjectTopics.length,
          )
        : 0,
    };
  });
  return (
    <FeaturePage
      title="Your progress"
      description="A transparent snapshot of the work you've recorded. Readiness needs enough practice data to be meaningful."
    >
      <div className="mt-8 grid gap-4 sm:grid-cols-3">
        <div className="rounded-2xl bg-white p-6">
          <p className="text-sm text-muted">Topic mastery</p>
          <p className="mt-3 text-3xl font-semibold">{mastery}%</p>
          <ProgressBar value={mastery} className="mt-4" />
        </div>
        <div className="rounded-2xl bg-white p-6">
          <p className="text-sm text-muted">Study time recorded</p>
          <p className="mt-3 text-3xl font-semibold">
            {Math.floor(minutes / 60)}h {minutes % 60}m
          </p>
          <p className="mt-2 text-xs text-muted">
            Across {sessions.length} sessions
          </p>
        </div>
        <div className="rounded-2xl bg-white p-6">
          <p className="text-sm text-muted">Quiz accuracy</p>
          <p className="mt-3 text-3xl font-semibold">
            {attempts.length ? `${accuracy}%` : "—"}
          </p>
          <p className="mt-2 text-xs text-muted">
            {attempts.length} scored attempts
          </p>
        </div>
      </div>
      <ProgressInsights daily={daily} mastery={masteryBySubject} />
      <div className="mt-6 rounded-2xl border border-black/5 bg-white p-6">
        <h2 className="font-semibold">Exam readiness</h2>
        <p className="mt-2 text-sm leading-6 text-muted">
          Examo does not yet assign a single readiness score. A reliable
          indicator needs syllabus coverage, topic-level accuracy, consistent
          study history and timed mock-exam performance. As you record these,
          review each signal separately rather than trusting a precise-looking
          number.
        </p>
        <div className="mt-5 space-y-4">
          {[
            [
              "Topic coverage",
              topics.length
                ? `${topics.length} topics tracked`
                : "No topics recorded yet",
            ],
            ["Study consistency", `${sessions.length} study sessions recorded`],
            [
              "Exam simulation",
              attempts.length
                ? `${attempts.length} scored quiz attempts`
                : "No scored attempts yet",
            ],
          ].map(([a, b]) => (
            <div
              key={a}
              className="flex justify-between gap-4 border-t border-black/5 pt-3 text-sm"
            >
              <span className="font-medium">{a}</span>
              <span className="text-right text-muted">{b}</span>
            </div>
          ))}
        </div>
      </div>
    </FeaturePage>
  );
}
