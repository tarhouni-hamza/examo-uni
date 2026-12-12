import { FeaturePage } from "@/components/feature-page";
import { MockTimer } from "@/components/mock-timer";
import { auth } from "@/auth";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { Quiz } from "@/components/quiz";
import Link from "next/link";
export default async function MockExam() {
  const s = await auth();
  if (!s?.user?.id) redirect("/login");
  const questions = await prisma.question.findMany({
    where: { userId: s.user.id, type: "MCQ" },
    include: { options: { orderBy: { order: "asc" } } },
    orderBy: { createdAt: "desc" },
    take: 20,
  });
  const profile = await prisma.profile.findUnique({
    where: { userId: s.user.id },
    select: { language: true },
  });
  const locale =
    profile?.language === "ar" || profile?.language === "fr"
      ? profile.language
      : "en";
  const safe = questions
    .filter((question) => question.options.length >= 2)
    .map((question) => ({
      id: question.id,
      prompt: question.prompt,
      options: question.options.map((option) => ({
        id: option.id,
        text: option.text,
      })),
    }));
  return (
    <FeaturePage
      title="Mock exam"
      description="Set aside uninterrupted time and practice with a timer. Build your exam from questions you've added to Examo."
    >
      <div className="mt-6 rounded-2xl bg-brand-soft p-5 text-sm leading-6 text-brand-dark">
        This mock exam uses up to 20 questions from your own question bank. Your
        score is saved to your progress.
      </div>
      {safe.length ? (
        <>
          <MockTimer minutes={45} locale={locale} />
          <Quiz questions={safe} title="Mock exam" />
        </>
      ) : (
        <div className="mt-6 rounded-2xl border border-dashed border-black/10 bg-white p-8 text-center">
          <h2 className="font-semibold">Add questions to start a mock exam</h2>
          <p className="mt-2 text-sm text-muted">
            Create questions from your own notes. The exam begins when you have
            at least one question.
          </p>
          <Link
            href="/practice"
            className="mt-4 inline-flex rounded-xl bg-brand px-4 py-2.5 text-sm font-semibold text-white"
          >
            Create practice questions
          </Link>
        </div>
      )}
    </FeaturePage>
  );
}
