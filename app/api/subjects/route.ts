import { NextResponse } from "next/server";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import { subjectSchema } from "@/validators/study";
export async function GET() {
  const session = await auth();
  if (!session?.user?.id)
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const subjects = await prisma.subject.findMany({
    where: { userId: session.user.id, deletedAt: null },
    include: { chapters: { include: { topics: true } } },
    orderBy: { createdAt: "desc" },
  });
  return NextResponse.json({ subjects });
}
export async function POST(request: Request) {
  const session = await auth();
  if (!session?.user?.id)
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const body = await request.json().catch(() => null);
  const parsed = subjectSchema.safeParse(body);
  if (!parsed.success)
    return NextResponse.json(
      { error: "Invalid subject", details: parsed.error.flatten() },
      { status: 400 },
    );
  const subject = await prisma.subject.create({
    data: { ...parsed.data, userId: session.user.id, color: "#4057ff" },
  });
  return NextResponse.json({ subject }, { status: 201 });
}
