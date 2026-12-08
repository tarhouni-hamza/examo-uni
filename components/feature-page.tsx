import { AppShell } from "@/components/app-shell";
import Link from "next/link";
import { ArrowRight, BookOpen } from "lucide-react";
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
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="text-sm text-muted">Your learning workspace</p>
          <h1 className="mt-2 text-3xl font-semibold">{title}</h1>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-muted">
            {description}
          </p>
        </div>
        {action && (
          <Link
            href={href}
            className="inline-flex items-center gap-2 rounded-xl bg-brand px-4 py-3 text-sm font-semibold text-white"
          >
            {action}
            <ArrowRight size={15} />
          </Link>
        )}
      </div>
      {children || (
        <div className="mt-8 rounded-2xl border border-dashed border-black/10 bg-white p-10 text-center">
          <span className="mx-auto grid h-12 w-12 place-items-center rounded-2xl bg-brand-soft text-brand">
            <BookOpen />
          </span>
          <h2 className="mt-4 font-semibold">
            A space ready for your material
          </h2>
          <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-muted">
            Add your own content to begin. Examo does not invent official course
            material or past exam papers.
          </p>
        </div>
      )}
    </AppShell>
  );
}
