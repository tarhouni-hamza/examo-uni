"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  BookOpen,
  CalendarDays,
  ChartNoAxesCombined,
  ClipboardCheck,
  CreditCard,
  GraduationCap,
  Layers3,
  Settings,
  Users,
  Brain,
  FileText,
  AlertCircle,
  Timer,
} from "lucide-react";
const items = [
  ["Dashboard", "/dashboard", Layers3],
  ["Subjects", "/subjects", BookOpen],
  ["Practice", "/practice", ClipboardCheck],
  ["Flashcards", "/flashcards", Brain],
  ["Mock exam", "/mock-exam", Timer],
  ["Past papers", "/past-papers", FileText],
  ["Mistakes", "/mistakes", AlertCircle],
  ["Progress", "/progress", ChartNoAxesCombined],
  ["Study groups", "/groups", Users],
] as const;
const secondaryItems = [
  ["Settings", "/settings", Settings],
  ["Plans", "/pricing", CreditCard],
] as const;
export function Sidebar() {
  const path = usePathname();
  return (
    <aside
      data-app-navigation
      className="sticky top-0 hidden h-screen w-64 shrink-0 overflow-y-auto border-r border-black/5 bg-white px-5 py-7 lg:block"
    >
      <Link href="/dashboard" className="mb-10 flex items-center gap-3 px-2">
        <span className="grid h-10 w-10 place-items-center rounded-2xl bg-brand text-white">
          <GraduationCap size={22} />
        </span>
        <span className="text-xl font-bold tracking-tight">
          examo<span className="text-brand">.</span>
        </span>
      </Link>
      <p className="mb-3 px-3 text-[11px] font-semibold uppercase tracking-[.16em] text-muted">
        Workspace
      </p>
      <nav aria-label="Workspace navigation" className="space-y-1">
        {items.map(([label, href, Icon]) => {
          const active = path === href || path.startsWith(`${href}/`);
          return (
            <Link
              key={href}
              href={href}
              aria-current={active ? "page" : undefined}
              className={`flex min-h-11 items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand ${active ? "bg-brand-soft text-brand-dark" : "text-muted hover:bg-paper hover:text-ink"}`}
            >
              <Icon size={18} aria-hidden="true" />
              {label}
            </Link>
          );
        })}
      </nav>
      <div className="mt-10 border-t border-black/5 pt-5">
        {secondaryItems.map(([label, href, Icon]) => {
          const active = path === href || path.startsWith(`${href}/`);
          return (
            <Link
              key={href}
              href={href}
              aria-current={active ? "page" : undefined}
              className={`flex min-h-11 items-center gap-3 rounded-xl px-3 py-3 text-sm transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand ${active ? "bg-brand-soft font-medium text-brand-dark" : "text-muted hover:bg-paper hover:text-ink"}`}
            >
              <Icon size={18} aria-hidden="true" />
              {label}
            </Link>
          );
        })}
      </div>
      <div className="mt-12 rounded-2xl bg-brand-soft p-4">
        <div className="mb-2 flex items-center gap-2 text-brand-dark">
          <CalendarDays size={17} />
          <span className="text-xs font-semibold">Small steps count</span>
        </div>
        <p className="text-xs leading-5 text-muted">
          A steady 25 minutes today is better than a perfect plan you never
          start.
        </p>
      </div>
    </aside>
  );
}
