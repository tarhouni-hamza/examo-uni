import { FeaturePage } from "@/components/feature-page";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import { redirect } from "next/navigation";
import { Quiz } from "@/components/quiz";
export default async function Practice() {
  const s = await auth();
  if (!s?.user?.id) redirect("/login");
  const questions = await prisma.question.findMany({
    where: { userId: s.user.id, type: "MCQ" },
    include: { options: { orderBy: { order: "asc" } } },
    take: 10,
  });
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
