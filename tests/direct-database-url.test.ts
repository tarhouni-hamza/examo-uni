import { describe, expect, it } from "vitest";
import { resolveMigrationDatabaseUrl } from "../scripts/direct-database-url.mjs";

describe("migration database URL selection", () => {
  it("prefers a direct URL over the pooled runtime URL", () => {
    expect(
      resolveMigrationDatabaseUrl({
        DATABASE_URL: "postgresql://pooler/db",
        DATABASE_URL_UNPOOLED: "postgresql://direct/db",
      }),
    ).toEqual({ url: "postgresql://direct/db", source: "DATABASE_URL_UNPOOLED" });
  });

  it("builds an SSL direct URL from Vercel Neon integration variables", () => {
    const result = resolveMigrationDatabaseUrl({
      VERCEL: "1",
      DATABASE_URL: "postgresql://pooler/db",
      PGHOST_UNPOOLED: "ep.example.neon.tech",
      PGUSER: "owner",
      POSTGRES_PASSWORD: "pass@word",
      PGDATABASE: "examo",
    });

    expect(result?.source).toBe("Vercel Neon unpooled variables");
    const url = new URL(result!.url);
    expect(url.hostname).toBe("ep.example.neon.tech");
    expect(url.username).toBe("owner");
    expect(decodeURIComponent(url.password)).toBe("pass@word");
    expect(url.pathname).toBe("/examo");
    expect(url.searchParams.get("sslmode")).toBe("require");
  });

  it("refuses a pooled fallback on Vercel", () => {
    expect(
      resolveMigrationDatabaseUrl({
        VERCEL: "1",
        DATABASE_URL: "postgresql://pooler/db",
      }),
    ).toBeNull();
  });
});
