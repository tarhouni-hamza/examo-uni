import type { Locale } from "./i18n";

type DatedSession = { startedAt: Date; durationMinutes: number };
type DatedAttempt = { startedAt: Date; score: number | null };

export function dayKeyInTimeZone(date: Date, timeZone: string) {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(date);
  const part = (type: string) =>
    parts.find((item) => item.type === type)?.value ?? "00";
  return `${part("year")}-${part("month")}-${part("day")}`;
}

export function buildWeeklySeries(
  sessions: DatedSession[],
  attempts: DatedAttempt[],
  now: Date,
  timeZone: string,
  locale: Locale,
) {
  const todayKey = dayKeyInTimeZone(now, timeZone);
  const [year, month, day] = todayKey.split("-").map(Number);
  const firstDate = new Date(Date.UTC(year, month - 1, day - 6, 12));
  const minutesByDay = new Map<string, number>();
  const attemptsByDay = new Map<string, number[]>();

  for (const session of sessions) {
    const key = dayKeyInTimeZone(session.startedAt, timeZone);
    minutesByDay.set(
      key,
      (minutesByDay.get(key) ?? 0) + session.durationMinutes,
    );
  }
  for (const attempt of attempts) {
    if (attempt.score === null) continue;
    const key = dayKeyInTimeZone(attempt.startedAt, timeZone);
    attemptsByDay.set(key, [...(attemptsByDay.get(key) ?? []), attempt.score]);
  }

  return Array.from({ length: 7 }, (_, index) => {
    const date = new Date(firstDate);
    date.setUTCDate(date.getUTCDate() + index);
    const key = date.toISOString().slice(0, 10);
    const scores = attemptsByDay.get(key) ?? [];
    return {
      day: new Intl.DateTimeFormat(locale, {
        weekday: "short",
        timeZone: "UTC",
      }).format(date),
      date: key,
      minutes: minutesByDay.get(key) ?? 0,
      accuracy: scores.length
        ? Math.round(
            scores.reduce((total, score) => total + score, 0) / scores.length,
          )
        : null,
    };
  });
}
