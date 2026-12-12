import { NextResponse } from "next/server";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import { studyNoteSchema, studyNoteTopicIdSchema } from "@/lib/study-note";

export async function PUT(
  request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const session = await auth();
  if (!session?.user?.id)
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { id: topicId } = await params;
  if (!studyNoteTopicIdSchema.safeParse(topicId).success)
    return NextResponse.json({ error: "Topic not found" }, { status: 404 });
  const body = await request.json().catch(() => null);
  const parsed = studyNoteSchema.safeParse(body);
  if (!parsed.success)
    return NextResponse.json({ error: "Invalid note" }, { status: 400 });

  const topic = await prisma.topic.findFirst({
    where: {
      id: topicId,
      chapter: {
        deletedAt: null,
        subject: { userId: session.user.id, deletedAt: null },
      },
    },
    select: { id: true },
  });
  if (!topic)
    return NextResponse.json({ error: "Topic not found" }, { status: 404 });

  const note = await prisma.studyNote.upsert({
    where: { userId_topicId: { userId: session.user.id, topicId } },
    create: { userId: session.user.id, topicId, content: parsed.data.content },
    update: { content: parsed.data.content },
    select: { updatedAt: true },
  });
  return NextResponse.json({ saved: true, updatedAt: note.updatedAt });
}
