import { AppShell } from "@/components/app-shell";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import { notFound, redirect } from "next/navigation";
import { ProgressBar } from "@/components/progress-bar";
export default async function SubjectDetail({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const s = await auth();
  if (!s?.user?.id) redirect("/login");
  const { id } = await params;
  const subject = await prisma.subject.findFirst({
    where: { id, userId: s.user.id, deletedAt: null },
    include: {
      chapters: {
        where: { deletedAt: null },
        orderBy: { order: "asc" },
        include: { topics: true },
      },
    },
  });
  if (!subject) notFound();
  return (
    <AppShell>
      <p className="text-sm text-muted">Subjects / {subject.name}</p>
      <h1 className="mt-2 text-3xl font-semibold">{subject.name}</h1>
      <p className="mt-2 text-sm text-muted">
        {subject.examDate
          ? `Exam date: ${subject.examDate.toLocaleDateString()}`
          : "Add an exam date to help shape your plan."}
      </p>
      <div className="mt-8 space-y-4">
        {subject.chapters.map((c) => (
          <section
            key={c.id}
            className="rounded-2xl border border-black/5 bg-white p-6"
          >
            <div className="flex justify-between">
              <h2 className="font-semibold">{c.title}</h2>
              <span className="text-xs text-muted">
                {c.estimatedMinutes} min · Difficulty {c.difficulty}/5
              </span>
            </div>
            <div className="mt-4 space-y-3">
              {c.topics.map((t) => (
                <div key={t.id}>
                  <div className="mb-1 flex justify-between text-sm">
                    <span>{t.title}</span>
                    <span className="text-muted">{Math.round(t.mastery)}%</span>
                  </div>
                  <ProgressBar value={t.mastery} />
                </div>
              ))}
            </div>
            {!c.topics.length && (
              <p className="mt-3 text-sm text-muted">
                No topics added to this chapter yet.
              </p>
            )}
          </section>
        ))}
      </div>
      {!subject.chapters.length && (
        <div className="mt-8 rounded-2xl bg-white p-8 text-center text-sm text-muted">
          No chapters yet. Add chapters and topics as you organize this subject.
        </div>
      )}
    </AppShell>
  );
}
