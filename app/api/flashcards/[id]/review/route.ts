import { NextResponse } from "next/server";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import { scheduleNextReview } from "@/server/study-engine";
import { z } from "zod";
const schema = z.object({ rating: z.enum(["again", "hard", "good", "easy"]) });
export async function POST(
  request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const session = await auth();
  if (!session?.user?.id)
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const { id } = await params;
  const body = await request.json().catch(() => null);
  const parsed = schema.safeParse(body);
  if (!parsed.success)
    return NextResponse.json({ error: "Invalid rating" }, { status: 400 });
  const card = await prisma.flashcard.findFirst({
    where: { id, userId: session.user.id },
  });
  if (!card) return NextResponse.json({ error: "Not found" }, { status: 404 });
  const next = scheduleNextReview(card, parsed.data.rating);
  const updated = await prisma.flashcard.update({ where: { id }, data: next });
  return NextResponse.json({ card: updated });
}
