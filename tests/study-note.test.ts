import { describe, expect, it } from "vitest";
import { studyNoteSchema } from "../lib/study-note";

describe("study note validation", () => {
  it("accepts text notes up to the saved limit", () => {
    expect(
      studyNoteSchema.safeParse({ content: "Review the key idea." }).success,
    ).toBe(true);
    expect(
      studyNoteSchema.safeParse({ content: "a".repeat(50_000) }).success,
    ).toBe(true);
  });

  it("rejects malformed or oversized note payloads", () => {
    expect(
      studyNoteSchema.safeParse({ content: "a".repeat(50_001) }).success,
    ).toBe(false);
    expect(studyNoteSchema.safeParse({ content: 123 }).success).toBe(false);
  });
});
