import { FeaturePage } from "@/components/feature-page";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import { redirect } from "next/navigation";
export default async function Settings() {
  const s = await auth();
  if (!s?.user?.id) redirect("/login");
  const user = await prisma.user.findUnique({
    where: { id: s.user.id },
    include: { profile: true },
  });
  return (
    <FeaturePage
      title="Settings"
      description="Your account and study preferences."
    >
      <div className="mt-8 max-w-2xl rounded-2xl border border-black/5 bg-white p-6">
        <h2 className="font-semibold">Account</h2>
        <div className="mt-5 space-y-4 text-sm">
          <div>
            <p className="text-muted">Name</p>
            <p className="mt-1 font-medium">{user?.name || "Not set"}</p>
          </div>
          <div>
            <p className="text-muted">Email</p>
            <p className="mt-1 font-medium">{user?.email}</p>
          </div>
          <div>
            <p className="text-muted">Preferred language</p>
            <p className="mt-1 font-medium">
              {user?.profile?.language || "Arabic"}
            </p>
          </div>
          <div>
            <p className="text-muted">Daily study target</p>
            <p className="mt-1 font-medium">
              {user?.profile?.dailyStudyMinutes || 120} minutes
            </p>
          </div>
        </div>
        <p className="mt-6 border-t border-black/5 pt-4 text-xs leading-5 text-muted">
          Profile editing, data export and account deletion controls are not yet
          connected in this MVP scaffold.
        </p>
      </div>
    </FeaturePage>
  );
}
