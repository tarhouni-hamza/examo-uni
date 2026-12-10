"use client";

import { usePathname } from "next/navigation";

const pageNames: Record<string, string> = {
  "/dashboard": "Dashboard",
  "/subjects": "Subjects",
  "/practice": "Practice",
  "/flashcards": "Flashcards",
  "/mock-exam": "Mock exam",
  "/past-papers": "Past papers",
  "/mistakes": "Mistakes",
  "/progress": "Progress",
  "/groups": "Study groups",
  "/settings": "Settings",
  "/pricing": "Plans",
  "/onboarding": "Getting started",
  "/study-session": "Study session",
};

export function WorkspaceHeaderLabel() {
  const pathname = usePathname();
  const currentPage =
    pageNames[pathname] ??
    (pathname.startsWith("/subjects/") ? "Subject details" : "Workspace");

  return (
    <p className="truncate text-sm" aria-label={`Current page: ${currentPage}`}>
      <span className="text-muted">Workspace</span>
      <span className="mx-2 text-muted/50" aria-hidden="true">
        /
      </span>
      <span className="font-semibold text-ink">{currentPage}</span>
    </p>
  );
}
