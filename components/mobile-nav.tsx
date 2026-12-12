"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  AlertCircle,
  BookOpen,
  Brain,
  ChartNoAxesCombined,
  ClipboardCheck,
  CreditCard,
  FileText,
  Home,
  MoreHorizontal,
  Settings,
  Timer,
  Users,
} from "lucide-react";

const items = [
  ["Home", "/dashboard", Home],
  ["Subjects", "/subjects", BookOpen],
  ["Practice", "/practice", ClipboardCheck],
  ["Progress", "/progress", ChartNoAxesCombined],
] as const;

const moreItems = [
  ["Flashcards", "/flashcards", Brain],
  ["Mock exam", "/mock-exam", Timer],
  ["Past papers", "/past-papers", FileText],
  ["Mistakes", "/mistakes", AlertCircle],
  ["Study groups", "/groups", Users],
  ["Settings", "/settings", Settings],
  ["Plans", "/pricing", CreditCard],
] as const;

export function MobileNav() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const navRef = useRef<HTMLElement>(null);
  const moreButtonRef = useRef<HTMLButtonElement>(null);
  const moreIsActive = moreItems.some(
    ([, href]) => path === href || path.startsWith(`${href}/`),
  );

  useEffect(() => {
    setOpen(false);
  }, [path]);

  useEffect(() => {
    if (!open) return;

    function onPointerDown(event: PointerEvent) {
      if (!navRef.current?.contains(event.target as Node)) setOpen(false);
    }
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
        moreButtonRef.current?.focus();
      }
    }

    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  return (
    <nav
      ref={navRef}
      data-app-navigation
      aria-label="Mobile navigation"
      className="fixed inset-x-0 bottom-0 z-30 flex justify-around border-t border-black/10 bg-white/95 px-2 pb-[max(.5rem,env(safe-area-inset-bottom))] pt-2 shadow-[0_-8px_24px_rgba(24,31,61,.07)] backdrop-blur lg:hidden"
    >
      {items.map(([label, href, Icon]) => {
        const active =
          path === href ||
          (href === "/subjects" && path.startsWith("/subjects/"));
        return (
          <Link
            key={href}
            href={href}
            aria-current={active ? "page" : undefined}
            className={`flex min-h-12 min-w-14 flex-1 flex-col items-center justify-center gap-1 rounded-xl px-2 text-[11px] font-semibold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-brand ${active ? "text-brand-dark" : "text-muted hover:bg-paper"}`}
          >
            <Icon size={17} aria-hidden="true" />
            {label}
          </Link>
        );
      })}
      <button
        ref={moreButtonRef}
        type="button"
        aria-label="More sections"
        aria-expanded={open}
        aria-controls="mobile-more-menu"
        onClick={() => setOpen((isOpen) => !isOpen)}
        className={`flex min-h-12 min-w-14 flex-1 flex-col items-center justify-center gap-1 rounded-xl px-2 text-[11px] font-semibold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-brand ${moreIsActive || open ? "text-brand-dark" : "text-muted hover:bg-paper"}`}
      >
        <MoreHorizontal size={19} aria-hidden="true" />
        More
      </button>
      <div
        id="mobile-more-menu"
        hidden={!open}
        role="group"
        aria-label="More sections"
        className="absolute bottom-[calc(100%+.75rem)] right-3 z-40 w-[min(20rem,calc(100vw-1.5rem))] rounded-2xl border border-black/10 bg-white p-2 shadow-xl"
      >
        <p className="px-3 pb-2 pt-2 text-xs font-semibold uppercase tracking-wide text-muted">
          More sections
        </p>
        <div className="grid grid-cols-2 gap-1">
          {moreItems.map(([label, href, Icon]) => {
            const active = path === href || path.startsWith(`${href}/`);
            return (
              <Link
                key={href}
                href={href}
                aria-current={active ? "page" : undefined}
                onClick={() => setOpen(false)}
                className={`flex min-h-12 items-center gap-2 rounded-xl px-3 text-sm font-medium transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand ${active ? "bg-brand-soft text-brand-dark" : "text-muted hover:bg-paper hover:text-ink"}`}
              >
                <Icon size={17} aria-hidden="true" />
                {label}
              </Link>
            );
          })}
        </div>
      </div>
    </nav>
  );
}
