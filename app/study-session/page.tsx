import { FeaturePage } from "@/components/feature-page";
import { MockTimer } from "@/components/mock-timer";
import { auth } from "@/auth";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { resolveLocale } from "@/lib/i18n";
export default async function StudySession() {
  const s = await auth();
  if (!s?.user?.id) redirect("/login");
  const profile = await prisma.profile.findUnique({
    where: { userId: s.user.id },
    select: { language: true },
  });
  const locale = resolveLocale(profile?.language);
  return (
    <FeaturePage
      title="Focused study session"
      description="Put distractions aside and give one topic your full attention."
    >
      <MockTimer minutes={25} saveOnComplete locale={locale} />
      <p className="mt-4 max-w-xl text-xs text-muted">
        A completed 25 minute session is saved to your study history and
        included in your progress chart and spreadsheet export.
      </p>
    </FeaturePage>
  );
}
