import { describe, it, expect } from "vitest";
import {
  generateStudyPlan,
  scheduleNextReview,
  scoreQuiz,
  isAttemptExpired,
} from "../server/study-engine";
describe("study engine", () => {
  it("keeps each day's planned load within the available minutes", () => {
    const today = new Date("2026-12-01T00:00:00Z");
    const tasks = generateStudyPlan({
      today,
      examDate: new Date("2026-12-06T00:00:00Z"),
      availableMinutesPerDay: 90,
      topics: [
        {
          id: "a",
          title: "A",
          difficulty: 5,
          weight: 2,
          mastery: 0,
          estimatedMinutes: 240,
        },
        {
          id: "b",
          title: "B",
          difficulty: 3,
          weight: 1,
          mastery: 40,
          estimatedMinutes: 120,
        },
      ],
    });
    const totals = new Map<string, number>();
    for (const t of tasks) {
      const k = t.date.toISOString().slice(0, 10);
      totals.set(k, (totals.get(k) || 0) + t.durationMinutes);
    }
    for (const n of totals.values()) expect(n).toBeLessThanOrEqual(90);
  });
  it("schedules failed recall quickly and successful recall further out", () => {
    const now = new Date("2026-01-01T00:00:00Z");
    const again = scheduleNextReview(
      { ease: 2.5, intervalDays: 6, repetitions: 3 },
      "again",
      now,
    );
    const easy = scheduleNextReview(
      { ease: 2.5, intervalDays: 6, repetitions: 3 },
      "easy",
      now,
    );
    expect(again.intervalDays).toBe(1);
    expect(easy.intervalDays).toBeGreaterThan(1);
  });
  it("scores quiz answers transparently", () => {
    expect(
      scoreQuiz([
        { isCorrect: true },
        { isCorrect: false },
        { isCorrect: true },
      ]),
    ).toEqual({ total: 3, correct: 2, incorrect: 1, percentage: 67 });
    expect(scoreQuiz([]).percentage).toBe(0);
  });
  it("detects expired attempts", () => {
    expect(isAttemptExpired(new Date(0), 60, new Date(60000))).toBe(true);
    expect(isAttemptExpired(new Date(0), 60, new Date(59999))).toBe(false);
  });
});
