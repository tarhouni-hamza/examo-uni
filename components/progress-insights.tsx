"use client";

import { useState } from "react";
import Link from "next/link";
import { messages, type Locale } from "@/lib/i18n";
import { Download, LoaderCircle } from "lucide-react";
import {
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
  BarChart,
  Bar,
} from "recharts";

type DailyPoint = {
  day: string;
  date: string;
  minutes: number;
  accuracy: number | null;
};
type SubjectPoint = { subject: string; mastery: number };

export function ProgressInsights({
  daily,
  mastery,
  locale,
  hasSubjects,
}: {
  daily: DailyPoint[];
  mastery: SubjectPoint[];
  locale: Locale;
  hasSubjects: boolean;
}) {
  const [downloading, setDownloading] = useState(false);
  const [error, setError] = useState("");
  const copy = messages[locale];

  async function downloadWorkbook() {
    setDownloading(true);
    setError("");
    try {
      const response = await fetch("/api/export/progress");
      if (!response.ok) throw new Error("Export failed. Please try again.");
      const blob = await response.blob();
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = "examo-study-progress.xlsx";
      document.body.append(link);
      link.click();
      link.remove();
      URL.revokeObjectURL(url);
    } catch {
      setError("Could not download your spreadsheet. Please try again.");
    } finally {
      setDownloading(false);
    }
  }

  return (
    <div className="mt-6 space-y-5">
      <div className="flex flex-col gap-3 rounded-2xl border border-black/5 bg-white p-5 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="font-semibold">Study trends</h2>
          <p className="mt-1 text-xs text-muted">
            Only sessions and results saved to your account are included.
          </p>
        </div>
        <button
          type="button"
          onClick={() => void downloadWorkbook()}
          disabled={downloading}
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-brand px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-brand-dark disabled:cursor-wait disabled:opacity-60"
        >
          {downloading ? (
            <LoaderCircle size={16} className="animate-spin" />
          ) : (
            <Download size={16} />
          )}
          {downloading ? "Preparing file…" : "Export to Excel"}
        </button>
      </div>
      {error && (
        <p role="alert" className="text-sm text-red-700">
          {error}
        </p>
      )}
      <div className="grid gap-5 xl:grid-cols-2">
        <section
          dir={locale === "ar" ? "rtl" : "ltr"}
          className="min-w-0 rounded-2xl border border-black/5 bg-white p-5 sm:p-6"
        >
          <h3 className="font-semibold">{copy.chartStudyMinutes}</h3>
          <p className="mt-1 text-xs text-muted">
            Daily time from recorded study sessions.
          </p>
          {daily.some((point) => point.minutes > 0) ? (
            <>
              <div
                className="mt-5 h-64 w-full"
                role="img"
                aria-label={copy.chartStudyMinutes}
                aria-describedby="study-chart-data"
              >
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart
                    data={daily}
                    margin={{ top: 8, right: 10, left: -18, bottom: 0 }}
                  >
                    <CartesianGrid stroke="#e7ebf5" strokeDasharray="3 3" />
                    <XAxis
                      dataKey="day"
                      tickLine={false}
                      axisLine={false}
                      tick={{ fontSize: 11, fill: "#77819c" }}
                    />
                    <YAxis
                      allowDecimals={false}
                      tickLine={false}
                      axisLine={false}
                      tick={{ fontSize: 11, fill: "#77819c" }}
                    />
                    <Tooltip
                      formatter={(value) => [`${value} min`, "Study time"]}
                    />
                    <Line
                      type="monotone"
                      dataKey="minutes"
                      stroke="#4057ff"
                      strokeWidth={3}
                      dot={{ r: 4, fill: "#4057ff" }}
                      activeDot={{ r: 6 }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
              <ul id="study-chart-data" className="sr-only">
                {daily.map((point) => (
                  <li key={point.date}>
                    {point.date}: {point.minutes} minutes;{" "}
                    {point.accuracy === null
                      ? copy.noData
                      : `${point.accuracy}%`}
                  </li>
                ))}
              </ul>
            </>
          ) : (
            <div className="mt-5 grid min-h-64 place-items-center rounded-xl bg-paper px-5 py-8 text-center">
              <div>
                <p className="text-sm text-muted">{copy.noStudyTime}</p>
                <Link
                  href="/study-session"
                  className="mt-4 inline-flex min-h-11 items-center rounded-xl bg-brand px-4 py-2.5 text-sm font-semibold text-white hover:bg-brand-dark focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
                >
                  {copy.startSession}
                </Link>
              </div>
            </div>
          )}
        </section>
        <section className="min-w-0 rounded-2xl border border-black/5 bg-white p-5 sm:p-6">
          <h3 className="font-semibold">{copy.chartMastery}</h3>
          <p className="mt-1 text-xs text-muted">
            Average mastery recorded for each subject.
          </p>
          {mastery.length ? (
            <div
              className="mt-5 h-64 w-full"
              role="img"
              aria-label={copy.chartMastery}
            >
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={mastery}
                  margin={{ top: 8, right: 10, left: -18, bottom: 4 }}
                >
                  <CartesianGrid stroke="#e7ebf5" strokeDasharray="3 3" />
                  <XAxis
                    dataKey="subject"
                    tickLine={false}
                    axisLine={false}
                    tick={{ fontSize: 10, fill: "#77819c" }}
                    interval={0}
                    angle={-15}
                    textAnchor="end"
                    height={45}
                  />
                  <YAxis
                    domain={[0, 100]}
                    tickLine={false}
                    axisLine={false}
                    tick={{ fontSize: 11, fill: "#77819c" }}
                    unit="%"
                  />
                  <Tooltip formatter={(value) => [`${value}%`, "Mastery"]} />
                  <Bar
                    dataKey="mastery"
                    fill="#4057ff"
                    radius={[7, 7, 0, 0]}
                    maxBarSize={54}
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>
          ) : (
            <div className="mt-5 grid min-h-64 place-items-center rounded-xl bg-paper px-5 py-8 text-center">
              <div>
                <p className="text-sm text-muted">
                  {hasSubjects ? copy.noTopics : copy.noSubjects}
                </p>
                <Link
                  href="/subjects"
                  className="mt-4 inline-flex min-h-11 items-center rounded-xl border border-brand/25 bg-white px-4 py-2.5 text-sm font-semibold text-brand-dark hover:bg-brand-soft focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
                >
                  {copy.addTopics}
                </Link>
              </div>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
