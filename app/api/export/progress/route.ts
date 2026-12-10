import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import { buildXlsxWorkbook, type SpreadsheetCell } from "@/lib/xlsx";
import { NextResponse } from "next/server";

export const runtime = "nodejs";

export async function GET() {
  const session = await auth();
  if (!session?.user?.id)
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const userId = session.user.id;
  const [subjects, studySessions, quizAttempts] = await Promise.all([
    prisma.subject.findMany({
      where: { userId, deletedAt: null },
      select: {
        name: true,
        chapters: {
          where: { deletedAt: null },
          select: {
            title: true,
            topics: { select: { title: true, mastery: true } },
          },
        },
      },
      orderBy: { name: "asc" },
    }),
    prisma.studySession.findMany({
      where: { userId },
      select: { startedAt: true, durationMinutes: true, notes: true },
      orderBy: { startedAt: "desc" },
      take: 5000,
    }),
    prisma.quizAttempt.findMany({
      where: { userId, score: { not: null } },
      select: {
        title: true,
        startedAt: true,
        completedAt: true,
        durationSeconds: true,
        score: true,
      },
      orderBy: { startedAt: "desc" },
      take: 5000,
    }),
  ]);
  const totalMinutes = studySessions.reduce(
    (sum, item) => sum + item.durationMinutes,
    0,
  );
  const averageScore = quizAttempts.length
    ? quizAttempts.reduce((sum, item) => sum + (item.score ?? 0), 0) /
      quizAttempts.length
    : null;
  const sheets = [
    {
      name: "Overview",
      rows: [
        ["Examo study progress"],
        ["Exported", new Date().toISOString()],
        ["Subjects", subjects.length],
        ["Study sessions", studySessions.length],
        ["Study minutes", totalMinutes],
        ["Scored practice attempts", quizAttempts.length],
        [
          "Average quiz accuracy",
          averageScore === null
            ? "No attempts yet"
            : `${averageScore.toFixed(1)}%`,
        ],
      ] as SpreadsheetCell[][],
    },
    {
      name: "Topic mastery",
      rows: [
        ["Subject", "Chapter", "Topic", "Mastery (%)"],
        ...subjects.flatMap((subject) =>
          subject.chapters.flatMap((chapter) =>
            chapter.topics.map(
              (topic) =>
                [
                  subject.name,
                  chapter.title,
                  topic.title,
                  topic.mastery,
                ] as SpreadsheetCell[],
            ),
          ),
        ),
      ],
    },
    {
      name: "Study sessions",
      rows: [
        ["Started (UTC)", "Duration (minutes)", "Notes"],
        ...studySessions.map(
          (item) =>
            [
              item.startedAt.toISOString(),
              item.durationMinutes,
              item.notes ?? "",
            ] as SpreadsheetCell[],
        ),
      ],
    },
    {
      name: "Practice results",
      rows: [
        [
          "Practice",
          "Started (UTC)",
          "Completed (UTC)",
          "Duration (seconds)",
          "Score (%)",
        ],
        ...quizAttempts.map(
          (item) =>
            [
              item.title,
              item.startedAt.toISOString(),
              item.completedAt?.toISOString() ?? "",
              item.durationSeconds,
              item.score,
            ] as SpreadsheetCell[],
        ),
      ],
    },
  ];
  const data = buildXlsxWorkbook(sheets);
  return new Response(data, {
    status: 200,
    headers: {
      "Content-Type":
        "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
      "Content-Disposition": 'attachment; filename="examo-study-progress.xlsx"',
      "Cache-Control": "private, no-store",
    },
  });
}
