import { NextResponse } from "next/server";
import { z } from "zod";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";

const schema = z.object({
  answers: z
    .array(
      z.object({ questionId: z.string().uuid(), optionId: z.string().uuid() }),
    )
    .min(1)
    .max(50),
  startedAt: z.string().datetime(),
  title: z.enum(["Practice quiz", "Mock exam"]).default("Practice quiz"),
});

export async function POST(request: Request) {
  const session = await auth();
  if (!session?.user?.id)
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const body = await request.json().catch(() => null);
  const parsed = schema.safeParse(body);
  if (!parsed.success)
    return NextResponse.json(
      { error: "Invalid quiz answers" },
      { status: 400 },
    );
  const ids = parsed.data.answers.map((answer) => answer.questionId);
  if (new Set(ids).size !== ids.length)
    return NextResponse.json(
      { error: "Duplicate question answers" },
      { status: 400 },
    );

  const questions = await prisma.question.findMany({
    where: { userId: session.user.id, id: { in: ids }, type: "MCQ" },
    select: {
      id: true,
      topicId: true,
      options: { select: { id: true, isCorrect: true } },
    },
  });
  if (questions.length !== ids.length)
    return NextResponse.json({ error: "Question not found" }, { status: 400 });
  const byId = new Map(questions.map((question) => [question.id, question]));
  const evaluated = parsed.data.answers.map((answer) => {
    const question = byId.get(answer.questionId)!;
    const option = question.options.find((item) => item.id === answer.optionId);
    if (!option) return null;
    return {
      ...answer,
      topicId: question.topicId,
      isCorrect: option.isCorrect,
    };
  });
  if (evaluated.some((answer) => !answer))
    return NextResponse.json(
      { error: "An answer does not belong to its question" },
      { status: 400 },
    );

  const safeAnswers = evaluated as NonNullable<(typeof evaluated)[number]>[];
  const correct = safeAnswers.filter((answer) => answer.isCorrect).length;
  const score = Math.round((correct / safeAnswers.length) * 100);
  const startedAt = new Date(parsed.data.startedAt);
  const completedAt = new Date();
  if (
    startedAt > completedAt ||
    completedAt.getTime() - startedAt.getTime() > 2 * 60 * 60_000
  ) {
    return NextResponse.json(
      { error: "Quiz duration is out of range" },
      { status: 400 },
    );
  }

  const result = await prisma.$transaction(async (tx) => {
    const attempt = await tx.quizAttempt.create({
      data: {
        userId: session.user.id,
        title: parsed.data.title,
        startedAt,
        completedAt,
        durationSeconds: Math.floor(
          (completedAt.getTime() - startedAt.getTime()) / 1000,
        ),
        score,
        answers: {
          create: safeAnswers.map((answer) => ({
            questionId: answer.questionId,
            response: answer.optionId,
            isCorrect: answer.isCorrect,
          })),
        },
      },
      select: { id: true, score: true, completedAt: true },
    });
    const mistakes = safeAnswers.filter((answer) => !answer.isCorrect);
    if (mistakes.length) {
      await tx.mistake.createMany({
        data: mistakes.map((answer) => ({
          userId: session.user.id,
          questionId: answer.questionId,
          topicId: answer.topicId,
          note: "Review this practice question.",
          reviewAt: completedAt,
        })),
      });
    }
    return attempt;
  });

  return NextResponse.json(
    { attempt: result, correct, total: safeAnswers.length },
    { status: 201 },
  );
}
