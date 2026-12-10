import { FeaturePage } from "@/components/feature-page";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";

async function saveSettings(formData: FormData) {
  "use server";
  const session = await auth();
  if (!session?.user?.id) redirect("/login");
  const name = String(formData.get("name") ?? "").trim();
  const language = String(formData.get("language") ?? "");
  const dailyStudyMinutes = Number(formData.get("dailyStudyMinutes"));
  if (
    name.length < 2 ||
    name.length > 80 ||
    !["ar", "en", "fr"].includes(language) ||
    !Number.isInteger(dailyStudyMinutes) ||
    dailyStudyMinutes < 15 ||
    dailyStudyMinutes > 480
  )
    redirect("/settings?error=invalid");
  await prisma.$transaction([
    prisma.user.update({ where: { id: session.user.id }, data: { name } }),
    prisma.profile.upsert({
      where: { userId: session.user.id },
      create: { userId: session.user.id, language, dailyStudyMinutes },
      update: { language, dailyStudyMinutes },
    }),
  ]);
  revalidatePath("/settings");
  revalidatePath("/dashboard");
  redirect("/settings?saved=1");
}

export default async function Settings({
  searchParams,
}: {
  searchParams: Promise<{ error?: string; saved?: string }>;
}) {
  const s = await auth();
  if (!s?.user?.id) redirect("/login");
  const [{ error, saved }, user] = await Promise.all([
    searchParams,
    prisma.user.findUnique({
      where: { id: s.user.id },
      include: { profile: true },
    }),
  ]);
  return (
    <FeaturePage
      title="Settings"
      description="Your account and study preferences."
    >
      <form
        action={saveSettings}
        className="mt-8 max-w-2xl space-y-5 rounded-2xl border border-black/5 bg-white p-6"
      >
        <h2 className="font-semibold">Account and study preferences</h2>
        <div className="rounded-xl bg-paper px-4 py-3 text-sm">
          <span className="text-muted">Email</span>
          <p className="mt-1 font-medium">{user?.email}</p>
        </div>
        <label className="block text-sm font-medium">
          Name
          <input
            name="name"
            required
            minLength={2}
            maxLength={80}
            defaultValue={user?.name ?? ""}
            className="mt-2 w-full rounded-xl border border-black/10 px-4 py-3"
          />
        </label>
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="block text-sm font-medium">
            Preferred language
            <select
              name="language"
              defaultValue={user?.profile?.language ?? "ar"}
              className="mt-2 w-full rounded-xl border border-black/10 px-4 py-3"
            >
              <option value="ar">العربية</option>
              <option value="en">English</option>
              <option value="fr">Français</option>
            </select>
            <span className="mt-1 block text-xs font-normal text-muted">
              Saved to your study profile. Some screens may remain in English.
            </span>
          </label>
          <label className="block text-sm font-medium">
            Daily study target
            <select
              name="dailyStudyMinutes"
              defaultValue={String(user?.profile?.dailyStudyMinutes ?? 120)}
              className="mt-2 w-full rounded-xl border border-black/10 px-4 py-3"
            >
              {[30, 45, 60, 90, 120, 150, 180, 240, 300, 360, 420, 480].map(
                (minutes) => (
                  <option key={minutes} value={minutes}>
                    {minutes} minutes
                  </option>
                ),
              )}
            </select>
          </label>
        </div>
        {error && (
          <p role="alert" className="text-sm text-red-700">
            Check the name and study target, then try again.
          </p>
        )}
        {saved && (
          <p role="status" className="text-sm text-brand-dark">
            Your settings have been saved.
          </p>
        )}
        <button className="rounded-xl bg-brand px-5 py-3 text-sm font-semibold text-white hover:bg-brand-dark">
          Save settings
        </button>
      </form>
    </FeaturePage>
  );
}
