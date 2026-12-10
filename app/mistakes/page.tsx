import { FeaturePage } from "@/components/feature-page";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import { redirect } from "next/navigation";
import { MistakeList } from "@/components/mistake-list";
export default async function Mistakes() {
  const s = await auth();
  if (!s?.user?.id) redirect("/login");
  const mistakes = await prisma.mistake.findMany({
    where: { userId: s.user.id, resolvedAt: null },
    orderBy: { reviewAt: "asc" },
    take: 100,
  });
  return (
    <FeaturePage
      title="Mistake notebook"
      description="Treat mistakes as useful feedback. Review what went wrong and revisit the topic."
    >
      <MistakeList
        initialMistakes={mistakes.map((mistake) => ({
          id: mistake.id,
          note: mistake.note,
          reviewAt: mistake.reviewAt.toISOString(),
        }))}
      />
    </FeaturePage>
  );
}
