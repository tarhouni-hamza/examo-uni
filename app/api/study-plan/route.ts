import { NextResponse } from "next/server";
import { z } from "zod";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import { generateStudyPlan, isBeforeToday } from "@/server/study-engine";

const schema = z.object({
  subjectId: z.string().uuid(),
  availableMinutesPerDay: z.number().int().min(15).max(480),
});

export async function POST(request: Request) {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await request.json().catch(() => null);
  const parsed = schema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Invalid plan request" },
      { status: 400 },
    );
  }

  const subject = await prisma.subject.findFirst({
    where: {
      id: parsed.data.subjectId,
      userId: session.user.id,
      deletedAt: null,
    },
    include: {
      chapters: { where: { deletedAt: null }, include: { topics: true } },
    },
  });
  if (!subject)
    return NextResponse.json({ error: "Subject not found" }, { status: 404 });
  if (!subject.examDate)
    return NextResponse.json(
      { error: "Set an exam date first" },
      { status: 422 },
    );
  if (isBeforeToday(subject.examDate)) {
    return NextResponse.json(
      { error: "Exam date has passed" },
      { status: 422 },
    );
  }

  const topics = subject.chapters.flatMap((chapter) =>
    chapter.topics.length
      ? chapter.topics.map((topic) => ({
          id: topic.id,
          title: `${chapter.title}: ${topic.title}`,
          difficulty: chapter.difficulty,
          weight: subject.weight,
          mastery: topic.mastery,
          estimatedMinutes: chapter.estimatedMinutes / chapter.topics.length,
        }))
      : [
          {
            id: chapter.id,
            title: chapter.title,
            difficulty: chapter.difficulty,
            weight: subject.weight,
            mastery: 0,
            estimatedMinutes: chapter.estimatedMinutes,
          },
        ],
  );
  if (topics.length === 0) {
    return NextResponse.json(
      { error: "Add a chapter or topic before creating a revision plan" },
      { status: 422 },
    );
  }
  const tasks = generateStudyPlan({
    examDate: subject.examDate,
    availableMinutesPerDay: parsed.data.availableMinutesPerDay,
    topics,
  });
  const plan = await prisma.studyPlan.create({
    data: {
      userId: session.user.id,
      title: `${subject.name} revision plan`,
      endDate: subject.examDate,
      tasks: {
        create: tasks.map((task) => ({
          chapterId:
            subject.chapters.find((chapter) => chapter.id === task.topicId)
              ?.id ??
            subject.chapters.find((chapter) =>
              chapter.topics.some((topic) => topic.id === task.topicId),
            )?.id ??
            null,
          title: task.title,
          scheduledFor: task.date,
          durationMinutes: task.durationMinutes,
          priority: task.priority,
        })),
      },
    },
    include: { tasks: true },
  });

  return NextResponse.json({ plan }, { status: 201 });
}
