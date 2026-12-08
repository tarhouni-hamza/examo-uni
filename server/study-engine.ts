function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value));
}
export type PlanInput = {
  examDate: Date;
  availableMinutesPerDay: number;
  topics: {
    id: string;
    title: string;
    difficulty: number;
    weight: number;
    mastery: number;
    estimatedMinutes: number;
  }[];
  today?: Date;
};
export type PlannedTask = {
  topicId: string;
  title: string;
  date: Date;
  durationMinutes: number;
  priority: number;
};
export function isBeforeToday(date: Date, today = new Date()) {
  const dateAtMidnight = Date.UTC(
    date.getUTCFullYear(),
    date.getUTCMonth(),
    date.getUTCDate(),
  );
  const todayAtMidnight = Date.UTC(
    today.getUTCFullYear(),
    today.getUTCMonth(),
    today.getUTCDate(),
  );
  return dateAtMidnight < todayAtMidnight;
}
/** Greedy, workload-capped scheduler. High weight, low mastery and difficulty raise priority. */
export function generateStudyPlan(input: PlanInput): PlannedTask[] {
  const today = input.today ? new Date(input.today) : new Date();
  today.setUTCHours(0, 0, 0, 0);
  const end = new Date(input.examDate);
  end.setUTCHours(0, 0, 0, 0);
  if (end < today) return [];
  const days = Math.max(
    1,
    Math.ceil((end.getTime() - today.getTime()) / 86400000),
  );
  const capacity = clamp(Math.floor(input.availableMinutesPerDay), 15, 480);
  const queue = [...input.topics].sort((a, b) => score(b) - score(a));
  const result: PlannedTask[] = [];
  let day = 0,
    used = 0;
  for (const topic of queue) {
    let remaining = Math.max(
      15,
      Math.ceil(topic.estimatedMinutes * (1 + (100 - topic.mastery) / 100)),
    );
    while (remaining > 0 && day < days) {
      if (used >= capacity) {
        day++;
        used = 0;
      }
      if (day >= days) break;
      const duration = Math.min(remaining, capacity - used, 60);
      if (duration < 10) {
        day++;
        used = 0;
        continue;
      }
      const date = new Date(today);
      date.setUTCDate(today.getUTCDate() + day);
      result.push({
        topicId: topic.id,
        title: topic.title,
        date,
        durationMinutes: duration,
        priority: score(topic) >= 5 ? 1 : score(topic) >= 3 ? 2 : 3,
      });
      remaining -= duration;
      used += duration;
    }
  }
  return result;
}
function score(t: PlanInput["topics"][number]) {
  return t.weight * 2 + (100 - t.mastery) / 20 + t.difficulty / 3;
}
export type Rating = "again" | "hard" | "good" | "easy";
export function scheduleNextReview(
  current: { ease: number; intervalDays: number; repetitions: number },
  rating: Rating,
  now = new Date(),
) {
  let ease = current.ease,
    repetitions = current.repetitions,
    intervalDays = current.intervalDays;
  if (rating === "again") {
    repetitions = 0;
    intervalDays = 1;
    ease = Math.max(1.3, ease - 0.2);
  } else {
    repetitions += 1;
    const factor =
      rating === "hard" ? 1.2 : rating === "easy" ? ease + 0.3 : ease;
    intervalDays =
      repetitions === 1
        ? 1
        : repetitions === 2
          ? 3
          : Math.max(1, Math.round(intervalDays * factor));
    if (rating === "easy") ease += 0.15;
    if (rating === "hard") ease = Math.max(1.3, ease - 0.15);
  }
  const dueAt = new Date(now);
  dueAt.setDate(dueAt.getDate() + intervalDays);
  return { ease, repetitions, intervalDays, dueAt };
}
export function scoreQuiz(answers: { isCorrect: boolean }[]) {
  const total = answers.length;
  const correct = answers.filter((a) => a.isCorrect).length;
  return {
    total,
    correct,
    incorrect: total - correct,
    percentage: total ? Math.round((correct / total) * 100) : 0,
  };
}
export function isAttemptExpired(
  startedAt: Date,
  durationSeconds: number,
  now = new Date(),
) {
  return now.getTime() >= startedAt.getTime() + durationSeconds * 1000;
}
