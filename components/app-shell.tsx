import { Sidebar } from "@/components/sidebar";
import { auth } from "@/auth";
import { redirect } from "next/navigation";
import { Bell, Search } from "lucide-react";
import { ThemeToggle } from "@/components/theme-toggle";
import Link from "next/link";
export async function AppShell({ children }: { children: React.ReactNode }) {
  const session = await auth();
  if (!session?.user?.id) redirect("/login");
  return (
    <div className="min-h-screen bg-paper lg:flex">
      <Sidebar />
      <div className="min-w-0 flex-1">
        <header className="sticky top-0 z-20 flex h-[72px] items-center justify-between border-b border-black/5 bg-white/90 px-5 backdrop-blur md:px-9">
          <div className="text-sm text-muted">
            Your learning space <span className="mx-2 text-black/20">/</span>
            <span className="font-medium text-ink">Examo</span>
          </div>
          <div className="flex items-center gap-3">
            <ThemeToggle />
            <button
              aria-label="Search"
              className="rounded-xl p-2.5 text-muted hover:bg-paper"
            >
              <Search size={18} />
            </button>
            <button
              aria-label="Notifications"
              className="rounded-xl p-2.5 text-muted hover:bg-paper"
            >
              <Bell size={18} />
            </button>
            <div className="grid h-9 w-9 place-items-center rounded-full bg-[#e5ede9] text-xs font-bold text-brand-dark">
              {session.user.name?.slice(0, 1).toUpperCase() || "S"}
            </div>
          </div>
        </header>
        <main className="mx-auto max-w-[1440px] px-5 pb-24 pt-5 md:p-9">
          {children}
        </main>
        <nav
          aria-label="Mobile navigation"
          className="fixed inset-x-0 bottom-0 z-30 flex justify-around border-t border-black/5 bg-white/95 px-2 py-2 backdrop-blur lg:hidden"
        >
          {[
            ["Home", "/dashboard"],
            ["Subjects", "/subjects"],
            ["Practice", "/practice"],
            ["Progress", "/progress"],
            ["Groups", "/groups"],
          ].map(([label, href]) => (
            <Link
              key={href}
              href={href}
              className="rounded-lg px-2 py-2 text-[11px] font-medium text-muted"
            >
              {label}
            </Link>
          ))}
        </nav>
      </div>
    </div>
  );
}
