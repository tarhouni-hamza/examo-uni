import { FeaturePage } from "@/components/feature-page";
import { MockTimer } from "@/components/mock-timer";
import { auth } from "@/auth";
import { redirect } from "next/navigation";
export default async function StudySession() {
  const s = await auth();
  if (!s?.user?.id) redirect("/login");
  return (
    <FeaturePage
      title="Focused study session"
      description="Put distractions aside and give one topic your full attention."
    >
      <MockTimer minutes={25} />
      <p className="mt-4 max-w-xl text-xs text-muted">
        This focus timer is currently local to this page. Session history
        recording will be connected in a later increment.
      </p>
    </FeaturePage>
  );
}
