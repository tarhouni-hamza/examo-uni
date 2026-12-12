import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET() {
  try {
    const [database] = await prisma.$queryRaw<
      Array<{ userTable: string | null; studyNoteTable: string | null }>
    >`
      SELECT
        to_regclass('public."User"')::text AS "userTable",
        to_regclass('public."StudyNote"')::text AS "studyNoteTable"
    `;
    const schemaReady = Boolean(database?.userTable && database?.studyNoteTable);

    return NextResponse.json(
      {
        status: schemaReady ? "ok" : "not_ready",
        service: "examo",
        checks: {
          database: "ok",
          schema: schemaReady ? "ok" : "missing_required_tables",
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
