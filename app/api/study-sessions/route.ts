import { NextResponse } from "next/server";
import { z } from "zod";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";

const schema = z.object({
  durationMinutes: z.number().int().min(1).max(480),
  startedAt: z.string().datetime().optional(),
  subjectId: z.string().uuid().optional(),
});

export async function POST(request: Request) {
  const session = await auth();
  if (!session?.user?.id)
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const body = await request.json().catch(() => null);
  const parsed = schema.safeParse(body);
  if (!parsed.success)
    return NextResponse.json(
      { error: "Invalid study session" },
      { status: 400 },
    );

  const now = new Date();
  const startedAt = parsed.data.startedAt
    ? new Date(parsed.data.startedAt)
    : new Date(now.getTime() - parsed.data.durationMinutes * 60_000);
  if (
    startedAt > now ||
    now.getTime() - startedAt.getTime() > 8 * 60 * 60_000
  ) {
    return NextResponse.json(
      { error: "Study session time is out of range" },
      { status: 400 },
    );
  }

  if (parsed.data.subjectId) {
    const subject = await prisma.subject.findFirst({
      where: {
        id: parsed.data.subjectId,
        userId: session.user.id,
        deletedAt: null,
      },
      select: { id: true },
    });
    if (!subject)
      return NextResponse.json({ error: "Subject not found" }, { status: 404 });
  }

  const studySession = await prisma.studySession.create({
    data: {
      userId: session.user.id,
      subjectId: parsed.data.subjectId,
      startedAt,
      endedAt: now,
      durationMinutes: parsed.data.durationMinutes,
    },
    select: { id: true, startedAt: true, endedAt: true, durationMinutes: true },
  });
  return NextResponse.json({ studySession }, { status: 201 });
}
