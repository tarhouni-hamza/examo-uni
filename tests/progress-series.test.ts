import { describe, expect, it } from "vitest";
import { buildWeeklySeries, dayKeyInTimeZone } from "../lib/progress-series";

describe("weekly progress series", () => {
  it("returns seven dates in chronological order for the user's timezone", () => {
    const series = buildWeeklySeries(
      [],
      [],
      new Date("2026-12-12T12:00:00.000Z"),
      "Africa/Tunis",
      "en",
    );

    expect(series.map((point) => point.date)).toEqual([
      "2026-12-06",
      "2026-12-07",
      "2026-12-08",
      "2026-12-09",
      "2026-12-10",
      "2026-12-11",
      "2026-12-12",
    ]);
  });

  it("groups sessions and quiz results by local calendar day", () => {
    const series = buildWeeklySeries(
      [
        {
          startedAt: new Date("2026-12-06T23:30:00.000Z"),
          durationMinutes: 25,
        },
        {
          startedAt: new Date("2026-12-07T10:00:00.000Z"),
          durationMinutes: 15,
        },
      ],
      [
        { startedAt: new Date("2026-12-06T23:30:00.000Z"), score: 80 },
        { startedAt: new Date("2026-12-06T23:45:00.000Z"), score: 100 },
      ],
      new Date("2026-12-12T12:00:00.000Z"),
      "Africa/Tunis",
      "fr",
    );

    expect(
      dayKeyInTimeZone(new Date("2026-12-06T23:30:00.000Z"), "Africa/Tunis"),
    ).toBe("2026-12-07");
    expect(series[1]).toMatchObject({ minutes: 40, accuracy: 90 });
  });
});
