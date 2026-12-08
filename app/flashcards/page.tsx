import { FeaturePage } from "@/components/feature-page";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import { redirect } from "next/navigation";
import { FlashcardReview } from "@/components/flashcard-review";
export default async function Flashcards() {
  const s = await auth();
  if (!s?.user?.id) redirect("/login");
  const cards = await prisma.flashcard.findMany({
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
  });
  return (
    <FeaturePage
      title="Flashcards"
      description="Review what is due and strengthen recall over time."
    >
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
