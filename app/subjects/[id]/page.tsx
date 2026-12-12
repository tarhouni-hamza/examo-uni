import { AppShell } from "@/components/app-shell";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import { notFound, redirect } from "next/navigation";
import { ProgressBar } from "@/components/progress-bar";
import { PlanGenerator } from "@/components/plan-generator";
import { revalidatePath } from "next/cache";
import { TopicNotes } from "@/components/topic-notes";
import { resolveLocale } from "@/lib/i18n";

async function addChapter(formData: FormData) {
  "use server";
  const session = await auth();
  if (!session?.user?.id) redirect("/login");
  const subjectId = String(formData.get("subjectId") ?? "");
  const title = String(formData.get("title") ?? "").trim();
  const difficulty = Number(formData.get("difficulty") ?? 3);
  const estimatedMinutes = Number(formData.get("estimatedMinutes") ?? 60);
  if (
    title.length < 2 ||
    title.length > 120 ||
    !Number.isInteger(difficulty) ||
    difficulty < 1 ||
    difficulty > 5 ||
    !Number.isInteger(estimatedMinutes) ||
    estimatedMinutes < 15 ||
    estimatedMinutes > 480
  )
    redirect(`/subjects/${subjectId}?error=chapter`);
  const subject = await prisma.subject.findFirst({
    where: { id: subjectId, userId: session.user.id, deletedAt: null },
    select: { id: true },
  });
  if (!subject) notFound();
  const order = await prisma.chapter.count({ where: { subjectId } });
  await prisma.chapter.create({
    data: { subjectId, title, difficulty, estimatedMinutes, order },
  });
  revalidatePath(`/subjects/${subjectId}`);
  revalidatePath("/subjects");
  redirect(`/subjects/${subjectId}?added=chapter`);
}

async function addTopic(formData: FormData) {
  "use server";
  const session = await auth();
  if (!session?.user?.id) redirect("/login");
  const subjectId = String(formData.get("subjectId") ?? "");
  const chapterId = String(formData.get("chapterId") ?? "");
  const title = String(formData.get("title") ?? "").trim();
  if (title.length < 2 || title.length > 120)
    redirect(`/subjects/${subjectId}?error=topic`);
  const chapter = await prisma.chapter.findFirst({
    where: {
      id: chapterId,
      subject: { id: subjectId, userId: session.user.id, deletedAt: null },
      deletedAt: null,
    },
    select: { id: true },
  });
  if (!chapter) notFound();
  await prisma.topic.create({ data: { chapterId, title } });
  revalidatePath(`/subjects/${subjectId}`);
  revalidatePath("/dashboard");
  revalidatePath("/progress");
  redirect(`/subjects/${subjectId}?added=topic`);
}

export default async function SubjectDetail({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ error?: string; added?: string }>;
}) {
  const s = await auth();
  if (!s?.user?.id) redirect("/login");
  const [{ id }, { error, added }] = await Promise.all([params, searchParams]);
  const [subject, profile] = await Promise.all([
    prisma.subject.findFirst({
      where: { id, userId: s.user.id, deletedAt: null },
      include: {
        chapters: {
          where: { deletedAt: null },
          orderBy: { order: "asc" },
          include: {
            topics: true,
          },
        },
      },
    }),
    prisma.profile.findUnique({
      where: { userId: s.user.id },
      select: { language: true },
    }),
  ]);
  if (!subject) notFound();

  const topicIds = subject.chapters.flatMap((chapter) =>
    chapter.topics.map((topic) => topic.id),
  );
  let notesByTopic = new Map<string, string>();
  let notesAvailable = true;
  if (topicIds.length) {
    try {
      const notes = await prisma.studyNote.findMany({
        where: { userId: s.user.id, topicId: { in: topicIds } },
        select: { topicId: true, content: true },
      });
      notesByTopic = new Map(notes.map((note) => [note.topicId, note.content]));
    } catch (error) {
      notesAvailable = false;
      console.error("Could not load subject study notes", error);
    }
  }
  const locale = resolveLocale(profile?.language);
  return (
    <AppShell>
      <p className="text-sm text-muted">Subjects / {subject.name}</p>
      <h1 className="mt-2 text-3xl font-semibold">{subject.name}</h1>
      <p className="mt-2 text-sm text-muted">
        {subject.examDate
          ? `Exam date: ${subject.examDate.toLocaleDateString()}`
          : "Add an exam date to help shape your plan."}
      </p>
      {(error || added) && (
        <p
          role={error ? "alert" : "status"}
          className={`mt-3 text-sm ${error ? "text-red-700" : "text-brand-dark"}`}
        >
          {error === "chapter"
            ? "Check the chapter name, difficulty and study time."
            : error === "topic"
              ? "Enter a topic name."
              : added
                ? `${added === "chapter" ? "Chapter" : "Topic"} added.`
                : ""}
        </p>
      )}
      <div className="mt-6">
        <PlanGenerator subjectId={subject.id} />
      </div>
      <form
        action={addChapter}
        id="chapter-form"
        className="mt-5 grid gap-3 rounded-2xl border border-black/5 bg-white p-5 sm:grid-cols-[1fr_150px_150px_auto] sm:items-end"
      >
        <input type="hidden" name="subjectId" value={subject.id} />
        <label className="text-sm font-medium">
          Chapter name
          <input
            name="title"
            required
            minLength={2}
            maxLength={120}
            placeholder="Chapter title"
            className="mt-2 w-full rounded-xl border border-black/10 px-3 py-2.5"
          />
        </label>
        <label className="text-sm font-medium">
          Difficulty
          <select
            name="difficulty"
            defaultValue="3"
            className="mt-2 w-full rounded-xl border border-black/10 px-3 py-2.5"
          >
            {[1, 2, 3, 4, 5].map((level) => (
              <option key={level} value={level}>
                {level} / 5
              </option>
            ))}
          </select>
        </label>
        <label className="text-sm font-medium">
          Study time
          <input
            name="estimatedMinutes"
            type="number"
            min="15"
            max="480"
            step="15"
            defaultValue="60"
            required
            className="mt-2 w-full rounded-xl border border-black/10 px-3 py-2.5"
          />
        </label>
        <button className="rounded-xl bg-brand px-4 py-2.5 text-sm font-semibold text-white">
          Add chapter
        </button>
      </form>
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
                  {notesAvailable ? (
                    <TopicNotes
                      topicId={t.id}
                      topicTitle={t.title}
                      initialContent={notesByTopic.get(t.id) ?? ""}
                      locale={locale}
                    />
                  ) : (
                    <p role="status" className="mt-3 text-sm text-muted">
                      Study notes are temporarily unavailable. Your subject is
                      still available.
                    </p>
                  )}
                </div>
              ))}
            </div>
            {!c.topics.length && (
              <div className="mt-3 rounded-xl bg-paper p-4 text-sm text-muted">
                <p>No topics added to this chapter yet.</p>
                <a
                  href={`#new-topic-${c.id}`}
                  className="mt-2 inline-flex min-h-10 items-center rounded-lg px-2 font-semibold text-brand-dark underline underline-offset-2 focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand"
                >
                  Add the first topic
                </a>
              </div>
            )}
            <form
              action={addTopic}
              className="mt-5 flex flex-col gap-2 border-t border-black/5 pt-4 sm:flex-row"
            >
              <input type="hidden" name="subjectId" value={subject.id} />
              <input type="hidden" name="chapterId" value={c.id} />
              <label className="sr-only" htmlFor={`new-topic-${c.id}`}>
                New topic for {c.title}
              </label>
              <input
                id={`new-topic-${c.id}`}
                name="title"
                required
                minLength={2}
                maxLength={120}
                placeholder="Add a topic"
                className="min-w-0 flex-1 rounded-xl border border-black/10 px-3 py-2.5 text-sm"
              />
              <button className="rounded-xl border border-brand/25 px-4 py-2.5 text-sm font-semibold text-brand hover:bg-brand-soft">
                Add topic
              </button>
            </form>
          </section>
        ))}
      </div>
      {!subject.chapters.length && (
        <div className="mt-8 rounded-2xl bg-white p-8 text-center">
          <p className="text-sm text-muted">
            No chapters yet. Add chapters and topics as you organize this
            subject.
          </p>
          <a
            href="#chapter-form"
            className="mt-4 inline-flex min-h-11 items-center rounded-xl bg-brand px-4 py-2.5 text-sm font-semibold text-white hover:bg-brand-dark focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
          >
            Add a chapter
          </a>
        </div>
      )}
    </AppShell>
  );
}
