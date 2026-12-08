import { AppShell } from "@/components/app-shell";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
async function addSubject(data: FormData) {
  "use server";
  const session = await auth();
  if (!session?.user?.id) redirect("/login");
  const name = String(data.get("name") || "").trim();
  if (name.length < 2 || name.length > 80) redirect("/onboarding?error=1");
  const date = String(data.get("examDate") || "");
  await prisma.subject.create({
    data: {
      userId: session.user.id,
      name,
      examDate: date ? new Date(date) : null,
      weight: Number(data.get("weight") || 1),
    },
  });
  revalidatePath("/subjects");
  revalidatePath("/dashboard");
  redirect("/subjects");
}
export default async function Onboarding() {
  const s = await auth();
  if (!s?.user?.id) redirect("/login");
  return (
    <AppShell>
      <div className="mx-auto max-w-2xl">
        <p className="text-xs font-bold uppercase tracking-widest text-brand">
          First step
        </p>
        <h1 className="mt-3 text-3xl font-semibold">
          Set up your first subject
        </h1>
        <p className="mt-3 leading-7 text-muted">
          You don&apos;t need to upload all your notes now. Start with a course
          and an exam date; you can add chapters as you go.
        </p>
        <form
          action={addSubject}
          className="mt-8 space-y-5 rounded-2xl border border-black/5 bg-white p-6"
        >
          <label className="block text-sm font-medium">
            Subject name
            <input
              name="name"
              required
              minLength={2}
              maxLength={80}
              placeholder="e.g. Linear algebra"
              className="mt-2 w-full rounded-xl border border-black/10 px-4 py-3"
            />
          </label>
          <label className="block text-sm font-medium">
            Exam date (optional)
            <input
              name="examDate"
              type="date"
              className="mt-2 w-full rounded-xl border border-black/10 px-4 py-3"
            />
          </label>
          <label className="block text-sm font-medium">
            Importance
            <select
              name="weight"
              defaultValue="1"
              className="mt-2 w-full rounded-xl border border-black/10 px-4 py-3"
            >
              <option value="0.5">Low</option>
              <option value="1">Normal</option>
              <option value="2">High</option>
              <option value="3">Very high</option>
            </select>
          </label>
          <button className="rounded-xl bg-brand px-5 py-3 text-sm font-semibold text-white">
            Save subject
          </button>
        </form>
      </div>
    </AppShell>
  );
}
