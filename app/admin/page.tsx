import { auth, signOut } from "@/auth";
import Link from "next/link";
import { isAdminEmail } from "@/lib/admin";
import { prisma } from "@/lib/prisma";
import { redirect } from "next/navigation";
import {
  Activity,
  ArrowUpRight,
  CalendarDays,
  CircleUserRound,
  LogIn,
  ShieldCheck,
  UserPlus,
  UsersRound,
} from "lucide-react";

const dateKey = (date: Date) => date.toISOString().slice(0, 10);

async function switchToOwnerAccount() {
  "use server";
  await signOut({ redirectTo: "/login?callbackUrl=%2Fadmin" });
}

function formatDate(date: Date | null) {
  if (!date) return "No sign-in recorded";
  return new Intl.DateTimeFormat("en", {
    dateStyle: "medium",
    timeStyle: "short",
    timeZone: "UTC",
  }).format(date) + " UTC";
}

export default async function AdminDashboard() {
  const session = await auth();
  if (!session?.user?.id) redirect("/login?callbackUrl=%2Fadmin");
  if (!isAdminEmail(session.user.email)) {
    return (
      <main className="grid min-h-screen place-items-center bg-[#f5f7ff] px-4 py-10 text-slate-900">
        <section className="w-full max-w-lg rounded-3xl border border-slate-200 bg-white p-7 shadow-lg sm:p-9">
          <div className="grid h-12 w-12 place-items-center rounded-2xl bg-amber-50 text-amber-700">
            <ShieldCheck size={23} />
          </div>
          <h1 className="mt-5 text-2xl font-semibold">Owner account required</h1>
          <p className="mt-2 text-sm leading-6 text-slate-600">
            You are signed in as <strong className="break-all text-slate-900">{session.user.email || "an account without an email"}</strong>. This account is not on the Examo owner allowlist, so admin data stays hidden.
          </p>
          <p className="mt-3 text-sm leading-6 text-slate-600">
            Sign out, then sign in with the owner email address shown on the admin login page.
          </p>
          <form action={switchToOwnerAccount} className="mt-6">
            <button className="w-full rounded-xl bg-brand px-4 py-3 font-semibold text-white transition hover:bg-brand-dark">
              Sign out and switch account
            </button>
          </form>
          <Link href="/" className="mt-4 block text-center text-sm font-medium text-brand hover:underline">
            Return to Examo
          </Link>
        </section>
      </main>
    );
  }

  const now = new Date();
  const todayStart = new Date(now);
  todayStart.setUTCHours(0, 0, 0, 0);
  const last30Days = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000);
  const chartStart = new Date(todayStart);
  chartStart.setUTCDate(chartStart.getUTCDate() - 6);

  const [
    accountCount,
    newAccounts,
    signInsLast30Days,
    activeUserGroups,
    recentUsers,
    chartSignIns,
  ] = await Promise.all([
    prisma.user.count(),
    prisma.user.count({ where: { createdAt: { gte: last30Days } } }),
    prisma.auditLog.count({
      where: { action: "auth.sign_in", createdAt: { gte: last30Days } },
    }),
    prisma.auditLog.groupBy({
      by: ["userId"],
      where: {
        action: "auth.sign_in",
        userId: { not: null },
        createdAt: { gte: last30Days },
      },
      _max: { createdAt: true },
    }),
    prisma.user.findMany({
      orderBy: { createdAt: "desc" },
      take: 12,
      select: { id: true, name: true, email: true, createdAt: true },
    }),
    prisma.auditLog.findMany({
      where: { action: "auth.sign_in", createdAt: { gte: chartStart } },
      orderBy: { createdAt: "asc" },
      select: { createdAt: true },
    }),
  ]);

  const recentLoginLogs = recentUsers.length
    ? await prisma.auditLog.findMany({
        where: {
          action: "auth.sign_in",
          userId: { in: recentUsers.map((user) => user.id) },
        },
        orderBy: { createdAt: "desc" },
        distinct: ["userId"],
        select: { userId: true, createdAt: true },
      })
    : [];
  const lastLoginByUser = new Map(
    recentLoginLogs.map((log) => [log.userId, log.createdAt]),
  );
  const activeToday = activeUserGroups.filter(
    (group) => group._max.createdAt && group._max.createdAt >= todayStart,
  ).length;

  const days = Array.from({ length: 7 }, (_, index) => {
    const day = new Date(chartStart);
    day.setUTCDate(day.getUTCDate() + index);
    return {
      date: dateKey(day),
      label: new Intl.DateTimeFormat("en", {
        weekday: "short",
        timeZone: "UTC",
      }).format(day),
      count: 0,
    };
  });
  const countByDay = new Map(days.map((day) => [day.date, day]));
  for (const event of chartSignIns) {
    const day = countByDay.get(dateKey(event.createdAt));
    if (day) day.count += 1;
  }
  const maxDailySignIns = Math.max(1, ...days.map((day) => day.count));

  const stats = [
    {
      label: "Total accounts",
      value: accountCount,
      detail: "All registered Examo users",
      Icon: UsersRound,
      color: "text-blue-700 bg-blue-50",
    },
    {
      label: "New accounts · 30 days",
      value: newAccounts,
      detail: "Accounts created in the last 30 days",
      Icon: UserPlus,
      color: "text-violet-700 bg-violet-50",
    },
    {
      label: "Active today",
      value: activeToday,
      detail: "Unique successful sign-ins since 00:00 UTC",
      Icon: Activity,
      color: "text-emerald-700 bg-emerald-50",
    },
    {
      label: "Active · 30 days",
      value: activeUserGroups.length,
      detail: "Unique users with a successful sign-in",
      Icon: CircleUserRound,
      color: "text-amber-700 bg-amber-50",
    },
  ];

  return (
    <main className="min-h-screen bg-[#f5f7ff] px-4 py-6 text-slate-900 sm:px-7 sm:py-9 lg:px-10">
      <div className="mx-auto max-w-7xl">
        <header className="flex flex-col gap-5 rounded-3xl bg-gradient-to-br from-[#101a4b] via-[#1c327e] to-[#3558ec] p-6 text-white shadow-xl shadow-blue-950/10 sm:flex-row sm:items-end sm:justify-between sm:p-9">
          <div>
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-semibold text-blue-50">
              <ShieldCheck size={15} /> Private owner area
            </div>
            <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
              Examo admin
            </h1>
            <p className="mt-2 text-sm text-blue-100">Signed in as {session.user.email}</p>
            <p className="mt-2 max-w-xl text-sm leading-6 text-blue-100 sm:text-base">
              A live view of registrations and successful account activity.
            </p>
          </div>
          <a
            href="/dashboard"
            className="inline-flex min-h-11 items-center justify-center gap-2 self-start rounded-xl border border-white/25 bg-white/10 px-4 text-sm font-semibold transition hover:bg-white/20 sm:self-auto"
          >
            Open Examo <ArrowUpRight size={16} />
          </a>
        </header>

        <section aria-label="Account metrics" className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {stats.map(({ label, value, detail, Icon, color }) => (
            <article key={label} className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm sm:p-6">
              <div className="flex items-start justify-between gap-3">
                <p className="text-sm font-medium text-slate-500">{label}</p>
                <span className={`grid h-10 w-10 place-items-center rounded-xl ${color}`}>
                  <Icon size={19} />
                </span>
              </div>
              <p className="mt-5 text-4xl font-semibold tracking-tight tabular-nums">{value.toLocaleString()}</p>
              <p className="mt-2 text-xs leading-5 text-slate-500">{detail}</p>
            </article>
          ))}
        </section>

        <div className="mt-6 grid gap-6 xl:grid-cols-[1.2fr_0.8fr]">
          <section className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm sm:p-7">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h2 className="text-lg font-semibold">Sign-in activity</h2>
                <p className="mt-1 text-sm text-slate-500">Successful sign-ins over the last 7 days</p>
              </div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-50 px-3 py-1.5 text-xs font-semibold text-blue-700">
                <LogIn size={14} /> {signInsLast30Days.toLocaleString()} in 30 days
              </span>
            </div>
            <ol aria-label="Successful sign-ins per day, UTC" className="mt-7 grid grid-cols-7 gap-2 sm:gap-4">
              {days.map((day) => {
                const height = day.count
                  ? Math.max(8, Math.round((day.count / maxDailySignIns) * 100))
                  : 3;
                return (
                  <li key={day.date} aria-label={`${day.label}: ${day.count} sign-ins`} className="flex min-w-0 flex-col items-center gap-2">
                    <span className="text-xs font-medium tabular-nums text-slate-600">{day.count}</span>
                    <div className="flex h-32 w-full items-end justify-center rounded-xl bg-slate-50 p-1.5">
                      <div className="w-full max-w-12 rounded-t-lg bg-gradient-to-t from-blue-700 to-blue-400 transition-[height]" style={{ height: `${height}%` }} />
                    </div>
                    <span className="text-xs text-slate-500">{day.label}</span>
                  </li>
                );
              })}
            </ol>
          </section>

          <section className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm sm:p-7">
            <div className="flex items-center justify-between gap-3">
              <div>
                <h2 className="text-lg font-semibold">Activity at a glance</h2>
                <p className="mt-1 text-sm text-slate-500">Current account health</p>
              </div>
              <CalendarDays className="text-blue-600" size={20} />
            </div>
            <dl className="mt-6 divide-y divide-slate-100">
              <div className="flex items-center justify-between gap-4 py-4">
                <dt className="text-sm text-slate-600">Accounts with sign-in · 30d</dt>
                <dd className="font-semibold tabular-nums">{activeUserGroups.length}</dd>
              </div>
              <div className="flex items-center justify-between gap-4 py-4">
                <dt className="text-sm text-slate-600">Accounts without sign-in · 30d</dt>
                <dd className="font-semibold tabular-nums">{Math.max(0, accountCount - activeUserGroups.length)}</dd>
              </div>
              <div className="flex items-center justify-between gap-4 py-4">
                <dt className="text-sm text-slate-600">Latest account created</dt>
                <dd className="text-right text-sm font-medium">{recentUsers[0] ? formatDate(recentUsers[0].createdAt) : "No accounts yet"}</dd>
              </div>
            </dl>
            <p className="mt-3 rounded-xl bg-blue-50/70 p-3 text-xs leading-5 text-blue-900">
              Activity is based on successful sign-ins. Dates and daily totals use UTC.
            </p>
          </section>
        </div>

        <section className="mt-6 overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 px-5 py-5 sm:px-7">
            <div>
              <h2 className="text-lg font-semibold">Recently registered</h2>
              <p className="mt-1 text-sm text-slate-500">Latest Examo accounts and their most recent sign-in</p>
            </div>
            <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600">{recentUsers.length} shown</span>
          </div>
          {recentUsers.length === 0 ? (
            <p className="px-7 py-12 text-center text-sm text-slate-500">New accounts will appear here.</p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[680px] text-left text-sm">
                <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
                  <tr>
                    <th className="px-5 py-3.5 font-semibold sm:px-7">Account</th>
                    <th className="px-5 py-3.5 font-semibold">Registered</th>
                    <th className="px-5 py-3.5 font-semibold sm:px-7">Last sign-in</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {recentUsers.map((user) => (
                    <tr key={user.id}>
                      <td className="px-5 py-4 sm:px-7">
                        <span className="block font-medium text-slate-900">{user.name || "Student"}</span>
                        <span className="mt-0.5 block text-xs text-slate-500">{user.email}</span>
                      </td>
                      <td className="px-5 py-4 text-slate-600">{formatDate(user.createdAt)}</td>
                      <td className="px-5 py-4 text-slate-600 sm:px-7">{formatDate(lastLoginByUser.get(user.id) ?? null)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
        <footer className="mt-5 flex items-center justify-center gap-2 pb-6 text-xs text-slate-500">
          <ShieldCheck size={14} /> Owner access only
        </footer>
      </div>
    </main>
  );
}
