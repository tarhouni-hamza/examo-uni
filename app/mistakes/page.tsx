import { FeaturePage } from "@/components/feature-page";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import { redirect } from "next/navigation";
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
      <div className="mt-8 space-y-3">
        {mistakes.map((m) => (
          <article
            key={m.id}
            className="rounded-2xl border border-black/5 bg-white p-5"
          >
            <p className="text-sm">{m.note || "Mistake saved for review"}</p>
            <p className="mt-2 text-xs text-muted">
              Review due {m.reviewAt.toLocaleDateString()}
            </p>
          </article>
        ))}
      </div>
      {!mistakes.length && (
        <div className="mt-8 rounded-2xl border border-dashed border-black/10 bg-white p-10 text-center">
          <h2 className="font-semibold">No mistakes saved</h2>
          <p className="mt-2 text-sm text-muted">
            Incorrect answers can be added here as you practice.
          </p>
        </div>
      )}
    </FeaturePage>
  );
}
