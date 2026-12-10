import { FeaturePage } from "@/components/feature-page";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import { redirect } from "next/navigation";
import { FlashcardReview } from "@/components/flashcard-review";
import { revalidatePath } from "next/cache";

async function addFlashcard(formData: FormData) {
  "use server";
  const session = await auth();
  if (!session?.user?.id) redirect("/login");
  const front = String(formData.get("front") ?? "").trim();
  const back = String(formData.get("back") ?? "").trim();
  const subjectId = String(formData.get("subjectId") ?? "");
  if (
    front.length < 1 ||
    front.length > 500 ||
    back.length < 1 ||
    back.length > 2000
  )
    redirect("/flashcards?error=invalid");
  if (
    subjectId &&
    !(await prisma.subject.findFirst({
      where: { id: subjectId, userId: session.user.id, deletedAt: null },
      select: { id: true },
    }))
  )
    redirect("/flashcards?error=subject");
  await prisma.flashcard.create({
    data: {
      userId: session.user.id,
      subjectId: subjectId || null,
      front,
      back,
    },
  });
  revalidatePath("/flashcards");
  revalidatePath("/dashboard");
  redirect("/flashcards?created=1");
}
export default async function Flashcards({
  searchParams,
}: {
  searchParams: Promise<{ error?: string; created?: string }>;
}) {
  const s = await auth();
  if (!s?.user?.id) redirect("/login");
  const [{ error, created }, subjects, cards] = await Promise.all([
    searchParams,
    prisma.subject.findMany({
      where: { userId: s.user.id, deletedAt: null },
      select: { id: true, name: true },
      orderBy: { name: "asc" },
    }),
    prisma.flashcard.findMany({
      where: { userId: s.user.id, dueAt: { lte: new Date() } },
      orderBy: { dueAt: "asc" },
      take: 30,
      select: {
        id: true,
        front: true,
        back: true,
        ease: true,
        intervalDays: true,
        repetitions: true,
      },
    }),
  ]);
  return (
    <FeaturePage
      title="Flashcards"
      description="Review what is due and strengthen recall over time."
    >
      <form
        action={addFlashcard}
        className="mt-6 grid gap-3 rounded-2xl border border-black/5 bg-white p-5 sm:grid-cols-2"
      >
        <div className="sm:col-span-2">
          <h2 className="font-semibold">Create a flashcard</h2>
          <p className="mt-1 text-xs text-muted">
            Add your own question and answer; it will be scheduled for review
            today.
          </p>
        </div>
        <label className="text-sm font-medium">
          Prompt
          <input
            required
            maxLength={500}
            name="front"
            placeholder="What do you want to recall?"
            className="mt-2 w-full rounded-xl border border-black/10 px-3 py-2.5"
          />
        </label>
        <label className="text-sm font-medium">
          Answer
          <input
            required
            maxLength={2000}
            name="back"
            placeholder="Write the answer"
            className="mt-2 w-full rounded-xl border border-black/10 px-3 py-2.5"
          />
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
            Add flashcard
          </button>
        </div>
        {error && (
          <p role="alert" className="sm:col-span-2 text-sm text-red-700">
            {error === "subject"
              ? "Choose one of your subjects."
              : "Please enter a prompt and answer."}
          </p>
        )}
        {created && (
          <p role="status" className="sm:col-span-2 text-sm text-brand-dark">
            Flashcard added.
          </p>
        )}
      </form>
      {cards.length ? (
        <FlashcardReview cards={cards} />
      ) : (
        <div className="mt-8 rounded-2xl border border-dashed border-black/10 bg-white p-10 text-center">
          <h2 className="font-semibold">You&apos;re all caught up</h2>
          <p className="mt-2 text-sm text-muted">
            No flashcards are due right now. Add cards from your own course
            material to begin.
          </p>
        </div>
      )}
    </FeaturePage>
  );
}
