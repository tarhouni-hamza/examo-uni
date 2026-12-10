import { FeaturePage } from "@/components/feature-page";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import { redirect } from "next/navigation";
import { Quiz } from "@/components/quiz";
import { revalidatePath } from "next/cache";

async function addQuestion(formData: FormData) {
  "use server";
  const session = await auth();
  if (!session?.user?.id) redirect("/login");
  const prompt = String(formData.get("prompt") ?? "").trim();
  const options = ["A", "B", "C", "D"].map((key) =>
    String(formData.get(`option${key}`) ?? "").trim(),
  );
  const correct = String(formData.get("correct") ?? "A");
  const subjectId = String(formData.get("subjectId") ?? "");
  if (
    prompt.length < 4 ||
    prompt.length > 2000 ||
    options.some((value) => !value || value.length > 500) ||
    new Set(options.map((value) => value.toLowerCase())).size < 2 ||
    !["A", "B", "C", "D"].includes(correct)
  )
    redirect("/practice?error=invalid");
  if (
    subjectId &&
    !(await prisma.subject.findFirst({
      where: { id: subjectId, userId: session.user.id, deletedAt: null },
      select: { id: true },
    }))
  )
    redirect("/practice?error=subject");
  await prisma.question.create({
    data: {
      userId: session.user.id,
      subjectId: subjectId || null,
      type: "MCQ",
      prompt,
      options: {
        create: options.map((text, index) => ({
          text,
          order: index,
          isCorrect: "ABCD"[index] === correct,
        })),
      },
    },
  });
  revalidatePath("/practice");
  redirect("/practice?created=1");
}

export default async function Practice({
  searchParams,
}: {
  searchParams: Promise<{ error?: string; created?: string }>;
}) {
  const s = await auth();
  if (!s?.user?.id) redirect("/login");
  const [{ error, created }, subjects, questions] = await Promise.all([
    searchParams,
    prisma.subject.findMany({
      where: { userId: s.user.id, deletedAt: null },
      select: { id: true, name: true },
      orderBy: { name: "asc" },
    }),
    prisma.question.findMany({
      where: { userId: s.user.id, type: "MCQ" },
      include: { options: { orderBy: { order: "asc" } } },
      take: 10,
    }),
  ]);
  const safe = questions.map((q) => ({
    id: q.id,
    prompt: q.prompt,
    options: q.options.map((o) => ({ id: o.id, text: o.text })),
  }));
  return (
    <FeaturePage
      title="Practice"
      description="Use short quizzes to test understanding, not just recognition."
    >
      <form
        action={addQuestion}
        className="mt-6 grid gap-3 rounded-2xl border border-black/5 bg-white p-5 sm:grid-cols-2"
      >
        <div className="sm:col-span-2">
          <h2 className="font-semibold">Add a practice question</h2>
          <p className="mt-1 text-xs text-muted">
            Create a multiple-choice question from your course notes.
          </p>
        </div>
        <label className="text-sm font-medium sm:col-span-2">
          Question
          <textarea
            required
            minLength={4}
            maxLength={2000}
            name="prompt"
            rows={2}
            placeholder="Write a question…"
            className="mt-2 w-full rounded-xl border border-black/10 px-3 py-2.5"
          />
        </label>
        {(["A", "B", "C", "D"] as const).map((letter) => (
          <label key={letter} className="text-sm font-medium">
            Option {letter}
            <input
              required
              maxLength={500}
              name={`option${letter}`}
              className="mt-2 w-full rounded-xl border border-black/10 px-3 py-2.5"
            />
          </label>
        ))}
        <label className="text-sm font-medium">
          Correct answer
          <select
            name="correct"
            defaultValue="A"
            className="mt-2 w-full rounded-xl border border-black/10 px-3 py-2.5"
          >
            {["A", "B", "C", "D"].map((letter) => (
              <option key={letter}>{letter}</option>
            ))}
          </select>
        </label>
        <label className="text-sm font-medium">
          Subject (optional)
          <select
            name="subjectId"
            defaultValue=""
            className="mt-2 w-full rounded-xl border border-black/10 px-3 py-2.5"
          >
            <option value="">No subject</option>
            {subjects.map((subject) => (
              <option key={subject.id} value={subject.id}>
                {subject.name}
              </option>
            ))}
          </select>
        </label>
        <div className="flex items-end">
          <button className="rounded-xl bg-brand px-4 py-2.5 text-sm font-semibold text-white hover:bg-brand-dark">
            Save question
          </button>
        </div>
        {error && (
          <p role="alert" className="sm:col-span-2 text-sm text-red-700">
            {error === "subject"
              ? "Choose one of your subjects."
              : "Complete the question and all four choices."}
          </p>
        )}
        {created && (
          <p role="status" className="sm:col-span-2 text-sm text-brand-dark">
            Question saved to your practice bank.
          </p>
        )}
      </form>
      {safe.length ? (
        <Quiz questions={safe} />
      ) : (
        <div className="mt-8 rounded-2xl border border-dashed border-black/10 bg-white p-10 text-center">
          <h2 className="font-semibold">Your question bank starts here</h2>
          <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-muted">
            Add your own multiple-choice questions or import a question set. No
            official papers are bundled with this account.
          </p>
        </div>
      )}
    </FeaturePage>
  );
}
