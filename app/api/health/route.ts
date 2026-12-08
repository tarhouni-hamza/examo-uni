import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET() {
  try {
    const [database] = await prisma.$queryRaw<
      Array<{ userTable: string | null }>
    >`
      SELECT to_regclass('public."User"')::text AS "userTable"
    `;
    const schemaReady = Boolean(database?.userTable);

    return NextResponse.json(
      {
        status: schemaReady ? "ok" : "not_ready",
        service: "examo",
        checks: {
          database: "ok",
          schema: schemaReady ? "ok" : "missing",
        },
        timestamp: new Date().toISOString(),
      },
      { status: schemaReady ? 200 : 503 },
    );
  } catch {
    return NextResponse.json(
      {
        status: "not_ready",
        service: "examo",
        checks: { database: "unavailable", schema: "unknown" },
        timestamp: new Date().toISOString(),
      },
      { status: 503 },
    );
  }
}
