import { AppShell } from "@/components/app-shell";
import Link from "next/link";
import { ArrowRight, BookOpen, CircleArrowRight } from "lucide-react";
export function FeaturePage({
  title,
  description,
  children,
  action,
  href = "/onboarding",
}: {
  title: string;
  description: string;
  children?: React.ReactNode;
  action?: string;
  href?: string;
}) {
  return (
    <AppShell>
      <header className="mb-8 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
        <div className="max-w-3xl">
          <p className="page-eyebrow">Your study space</p>
          <h1 className="page-title mt-3">{title}</h1>
          <p className="mt-3 max-w-2xl text-sm leading-6 text-muted sm:text-base">
            {description}
          </p>
        </div>
        {action && (
          <Link href={href} className="button-primary shrink-0">
            {action}
            <ArrowRight size={15} aria-hidden="true" />
          </Link>
        )}
      </header>
      {children ?? (
        <section className="app-card grid gap-6 p-6 sm:grid-cols-[auto_1fr_auto] sm:items-center sm:p-8">
          <span className="grid h-14 w-14 place-items-center rounded-2xl bg-brand-soft text-brand">
            <BookOpen size={24} aria-hidden="true" />
          </span>
          <div className="max-w-2xl">
            <p className="page-eyebrow">A clean start</p>
            <h2 className="mt-2 text-lg font-semibold tracking-tight text-ink">
              Your own material, in one place.
            </h2>
            <p className="mt-2 text-sm leading-6 text-muted">
              Add a subject to begin. Examo helps you organize and practice your
              material; it does not invent official course content or past
              papers.
            </p>
          </div>
          <Link
            href="/onboarding"
            className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-black/10 bg-white px-4 py-2.5 text-sm font-semibold text-ink transition-colors hover:border-brand/25 hover:bg-paper focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand"
          >
            Add a subject <CircleArrowRight size={16} aria-hidden="true" />
          </Link>
        </section>
      )}
    </AppShell>
  );
}
