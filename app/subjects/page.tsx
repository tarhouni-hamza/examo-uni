import { AppShell } from "@/components/app-shell";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import { redirect } from "next/navigation";
import Link from "next/link";
import { BookOpen, Plus, ArrowRight } from "lucide-react";
export default async function Subjects() {
  const s = await auth();
  if (!s?.user?.id) redirect("/login");
  const subjects = await prisma.subject.findMany({
    where: { userId: s.user.id, deletedAt: null },
    include: { chapters: true },
    orderBy: { createdAt: "desc" },
  });
  return (
    <AppShell>
      <div className="flex items-end justify-between">
        <div>
          <p className="text-sm text-muted">Your learning workspace</p>
          <h1 className="mt-2 text-3xl font-semibold">My subjects</h1>
          <p className="mt-2 text-sm text-muted">
            Organize courses into chapters and topics.
          </p>
        </div>
      </div>
      <div className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {subjects.map((x) => (
          <article
            key={x.id}
            className="rounded-2xl border border-black/5 bg-white p-6 shadow-soft"
          >
            <div className="flex items-center justify-between">
              <span className="rounded-xl bg-brand-soft p-3 text-brand">
                <BookOpen />
              </span>
              <span className="text-xs text-muted">
                {x.chapters.length} chapters
              </span>
            </div>
            <h2 className="mt-5 font-semibold">{x.name}</h2>
            <p className="mt-2 text-sm text-muted">
              {x.examDate
                ? `Exam: ${x.examDate.toLocaleDateString()}`
                : "No exam date set"}
            </p>
            <Link
              href={`/subjects/${x.id}`}
              className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-brand"
            >
              Open subject <ArrowRight size={15} />
            </Link>
          </article>
        ))}
        <Link
          href="/onboarding"
          className="flex min-h-48 flex-col items-center justify-center rounded-2xl border border-dashed border-brand/30 bg-brand-soft/30 p-6 text-center hover:bg-brand-soft"
        >
          <span className="rounded-xl bg-white p-3 text-brand">
            <Plus />
          </span>
          <b className="mt-3 text-sm">Add a subject</b>
          <span className="mt-1 text-xs text-muted">
            Start with a course name and exam date
          </span>
        </Link>
      </div>
      {!subjects.length && (
        <div className="mt-6 rounded-2xl bg-white p-6 text-center text-sm text-muted">
          No subjects yet. Add your first one to start building a revision plan.
        </div>
      )}
    </AppShell>
  );
}
