import { Sidebar } from "@/components/sidebar";
import { auth } from "@/auth";
import { redirect } from "next/navigation";
import { ThemeToggle } from "@/components/theme-toggle";
import { AppHeaderActions } from "@/components/app-header-actions";
import { MobileNav } from "@/components/mobile-nav";
import { prisma } from "@/lib/prisma";
import Link from "next/link";
import { WorkspaceHeaderLabel } from "@/components/workspace-header-label";
import { isAdminEmail } from "@/lib/admin";
import { ShieldCheck } from "lucide-react";
export async function AppShell({ children }: { children: React.ReactNode }) {
  const session = await auth();
  if (!session?.user?.id) redirect("/login");
  const now = new Date();
  const [subjects, dueCards, dueTasks] = await Promise.all([
    prisma.subject.findMany({
      where: { userId: session.user.id, deletedAt: null },
      select: { id: true, name: true, examDate: true },
      orderBy: { name: "asc" },
    }),
    prisma.flashcard.count({
      where: { userId: session.user.id, dueAt: { lte: now } },
    }),
    prisma.studyTask.count({
      where: {
        plan: { userId: session.user.id },
        status: "TODO",
        scheduledFor: { lte: now },
      },
    }),
  ]);
  const notices = [
    ...(dueCards
      ? [
          {
            label: `${dueCards} flashcard${dueCards === 1 ? "" : "s"} due`,
            detail: "Keep your recall practice moving with a quick review.",
            href: "/flashcards",
          },
        ]
      : []),
    ...(dueTasks
      ? [
          {
            label: `${dueTasks} study task${dueTasks === 1 ? "" : "s"} ready`,
            detail:
              "Open your dashboard to review tasks scheduled for now or earlier.",
            href: "/dashboard",
          },
        ]
      : []),
    ...subjects
      .filter(
        (subject) =>
          subject.examDate &&
          subject.examDate >= now &&
          subject.examDate.getTime() - now.getTime() <= 7 * 86400000,
      )
      .slice(0, 2)
      .map((subject) => ({
        label: `${subject.name} exam coming up`,
        detail: `Exam date: ${subject.examDate!.toLocaleDateString()}. Check your revision plan.`,
        href: `/subjects/${subject.id}`,
      })),
  ];
  return (
    <div className="min-h-screen bg-paper lg:flex">
      <Sidebar />
      <div className="min-w-0 flex-1">
        <a
          href="#main-content"
          className="sr-only z-50 rounded-lg bg-white px-4 py-3 font-semibold text-brand shadow-lg focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
        >
          Skip to main content
        </a>
        <header
          data-app-header
          className="sticky top-0 z-20 flex h-16 items-center justify-between border-b border-black/5 bg-white/85 px-4 shadow-[0_1px_8px_rgba(28,39,95,.035)] backdrop-blur-xl sm:px-6 md:h-[72px] md:px-9"
        >
          <WorkspaceHeaderLabel />
          <div className="flex items-center gap-2 sm:gap-3">
            {isAdminEmail(session.user.email) && (
              <Link
                href="/admin"
                className="inline-flex min-h-10 items-center gap-2 rounded-xl bg-brand-soft px-3 text-xs font-semibold text-brand-dark transition hover:bg-brand/10 sm:text-sm"
              >
                <ShieldCheck size={16} /> Admin
              </Link>
            )}
            <ThemeToggle />
            <AppHeaderActions
              subjects={subjects.map(({ id, name }) => ({ id, name }))}
              notices={notices}
            />
            <Link
              href="/settings"
              aria-label="Open account settings"
              title="Account settings"
              className="grid h-10 w-10 place-items-center rounded-full bg-brand-soft text-sm font-bold text-brand-dark ring-1 ring-brand/10 transition hover:ring-2 hover:ring-brand/30 focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand"
            >
              {session.user.name?.slice(0, 1).toUpperCase() || "S"}
            </Link>
          </div>
        </header>
        <main
          id="main-content"
          tabIndex={-1}
          className="mx-auto max-w-[1440px] px-4 pb-28 pt-6 focus:outline-none sm:px-6 md:px-9 md:pb-28 md:pt-9 lg:pb-9"
        >
          {children}
        </main>
        <MobileNav />
      </div>
    </div>
  );
}
