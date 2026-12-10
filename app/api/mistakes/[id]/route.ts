import { NextResponse } from "next/server";
import { z } from "zod";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";

const schema = z.object({ resolved: z.boolean() });

export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const session = await auth();
  if (!session?.user?.id)
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const { id } = await params;
  if (!z.string().uuid().safeParse(id).success)
    return NextResponse.json({ error: "Mistake not found" }, { status: 404 });
  const parsed = schema.safeParse(await request.json().catch(() => null));
  if (!parsed.success)
    return NextResponse.json({ error: "Invalid update" }, { status: 400 });
  const mistake = await prisma.mistake.findFirst({
    where: { id, userId: session.user.id },
    select: { id: true },
  });
  if (!mistake)
    return NextResponse.json({ error: "Mistake not found" }, { status: 404 });
  const updated = await prisma.mistake.update({
    where: { id },
    data: { resolvedAt: parsed.data.resolved ? new Date() : null },
    select: { id: true, resolvedAt: true },
  });
  return NextResponse.json({ mistake: updated });
}
