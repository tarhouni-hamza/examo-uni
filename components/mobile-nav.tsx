"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  BookOpen,
  ChartNoAxesCombined,
  ClipboardCheck,
  Home,
  Users,
} from "lucide-react";

const items = [
  ["Home", "/dashboard", Home],
  ["Subjects", "/subjects", BookOpen],
  ["Practice", "/practice", ClipboardCheck],
  ["Progress", "/progress", ChartNoAxesCombined],
  ["Groups", "/groups", Users],
] as const;

export function MobileNav() {
  const path = usePathname();
  return (
    <nav
      aria-label="Mobile navigation"
      className="fixed inset-x-0 bottom-0 z-30 flex justify-around border-t border-black/5 bg-white/95 px-2 py-2 backdrop-blur lg:hidden"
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
            className={`flex min-w-14 flex-col items-center gap-1 rounded-lg px-2 py-1.5 text-[10px] font-medium transition ${active ? "text-brand-dark" : "text-muted hover:bg-paper"}`}
          >
            <Icon size={17} aria-hidden="true" />
            {label}
          </Link>
        );
      })}
    </nav>
  );
}
