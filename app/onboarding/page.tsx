import { AppShell } from "@/components/app-shell";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";

const majors = ["ENGINEERING", "MEDICINE", "LAW", "OTHER"] as const;

async function addSubject(data: FormData) {
  "use server";
  const session = await auth();
  if (!session?.user?.id) redirect("/login");
  const name = String(data.get("name") || "").trim();
  if (name.length < 2 || name.length > 80) redirect("/onboarding?error=1");
  const examDateInput = String(data.get("examDate") || "");
  const examDate = examDateInput ? new Date(`${examDateInput}T12:00:00`) : null;
  const weight = Number(data.get("weight") || 1);
  const major = String(data.get("major") || "OTHER");
  const academicYear = String(data.get("academicYear") || "");
  const semester = String(data.get("semester") || "");
  const dailyStudyMinutes = Number(data.get("dailyStudyMinutes") || 120);
  const universityName = String(data.get("university") || "")
    .trim()
    .replace(/\s+/g, " ");

  if (
    (examDateInput && Number.isNaN(examDate?.getTime())) ||
    ![0.5, 1, 2, 3].includes(weight) ||
    !majors.includes(major as (typeof majors)[number]) ||
    !["1", "2", "3", "4", "5", "6"].includes(academicYear) ||
    !["1", "2"].includes(semester) ||
    ![30, 60, 90, 120, 180, 240, 300].includes(dailyStudyMinutes) ||
    universityName.length > 120
  )
    redirect("/onboarding?error=1");

  await prisma.$transaction(async (tx) => {
    const university = universityName
      ? await tx.university.upsert({
          where: { name_country: { name: universityName, country: "Tunisia" } },
          update: {},
          create: { name: universityName, country: "Tunisia" },
          select: { id: true },
        })
      : null;

    await tx.profile.upsert({
      where: { userId: session.user.id },
      create: {
        userId: session.user.id,
        major: major as (typeof majors)[number],
        academicYear,
        semester,
        dailyStudyMinutes,
        universityId: university?.id ?? null,
      },
      update: {
        major: major as (typeof majors)[number],
        academicYear,
        semester,
        dailyStudyMinutes,
        ...(university ? { universityId: university.id } : {}),
      },
    });

    await tx.subject.create({
      data: {
        userId: session.user.id,
        name,
        color: "#4057ff",
        examDate,
        weight,
      },
    });
  });
  revalidatePath("/subjects");
  revalidatePath("/dashboard");
  redirect("/subjects");
}
export default async function Onboarding({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  const s = await auth();
  if (!s?.user?.id) redirect("/login");
  const [{ error }, profile] = await Promise.all([
    searchParams,
    prisma.profile.findUnique({
      where: { userId: s.user.id },
      select: {
        major: true,
        academicYear: true,
        semester: true,
        dailyStudyMinutes: true,
        university: { select: { name: true } },
      },
    }),
  ]);
  return (
    <AppShell>
      <div className="mx-auto max-w-2xl">
        <p className="page-eyebrow">Your Tunisian study setup</p>
        <h1 className="page-title mt-3">Build a plan around your semester</h1>
        <p className="mt-3 max-w-xl leading-7 text-muted">
          Add your university context and one course to get started. You can
          edit your preferences and add chapters whenever you&apos;re ready.
        </p>
        <form
          action={addSubject}
          className="app-card mt-8 space-y-5 p-6 sm:p-8"
        >
          {error && (
            <p
              role="alert"
              className="rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700"
            >
              Check the profile and subject details, then try again.
            </p>
          )}
          <div>
            <h2 className="font-semibold">Your university profile</h2>
            <p className="mt-1 text-sm text-muted">
              This helps Examo shape a realistic study schedule for you.
            </p>
          </div>
          <label className="block text-sm font-medium">
            University in Tunisia{" "}
            <span className="font-normal text-muted">(optional)</span>
            <input
              name="university"
              maxLength={120}
              autoComplete="organization"
              defaultValue={profile?.university?.name ?? ""}
              placeholder="e.g. Université de Tunis or جامعة تونس"
              className="mt-2 w-full rounded-xl border border-black/10 px-4 py-3"
            />
          </label>
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="block text-sm font-medium">
              Field of study
              <select
                name="major"
                defaultValue={profile?.major ?? "OTHER"}
                className="mt-2 w-full rounded-xl border border-black/10 px-4 py-3"
              >
                <option value="ENGINEERING">Engineering and technology</option>
                <option value="MEDICINE">Medicine and health</option>
                <option value="LAW">Law</option>
                <option value="OTHER">
                  Science, business, humanities, or other
                </option>
              </select>
            </label>
            <label className="block text-sm font-medium">
              Academic year
              <select
                name="academicYear"
                defaultValue={profile?.academicYear ?? "1"}
                className="mt-2 w-full rounded-xl border border-black/10 px-4 py-3"
              >
                {[1, 2, 3, 4, 5, 6].map((year) => (
                  <option key={year} value={year}>
                    Year {year}
                    {year === 6 ? "+" : ""}
                  </option>
                ))}
              </select>
            </label>
            <label className="block text-sm font-medium">
              Semester
              <select
                name="semester"
                defaultValue={profile?.semester ?? "1"}
                className="mt-2 w-full rounded-xl border border-black/10 px-4 py-3"
              >
                <option value="1">Semester 1</option>
                <option value="2">Semester 2</option>
              </select>
            </label>
            <label className="block text-sm font-medium">
              Daily study target
              <select
                name="dailyStudyMinutes"
                defaultValue={String(profile?.dailyStudyMinutes ?? 120)}
                className="mt-2 w-full rounded-xl border border-black/10 px-4 py-3"
              >
                {[30, 60, 90, 120, 180, 240, 300].map((minutes) => (
                  <option key={minutes} value={minutes}>
                    {minutes} minutes
                  </option>
                ))}
              </select>
            </label>
          </div>
          <div className="border-t border-black/5 pt-5">
            <h2 className="font-semibold">Your first subject</h2>
            <p className="mt-1 text-sm text-muted">
              You can add chapters and topics after setup.
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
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
              Exam date{" "}
              <span className="font-normal text-muted">(optional)</span>
              <input
                name="examDate"
                type="date"
                className="mt-2 w-full rounded-xl border border-black/10 px-4 py-3"
              />
            </label>
            <label className="block text-sm font-medium sm:col-span-2">
              Subject importance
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
          </div>
          <button className="button-primary">Save profile and subject</button>
        </form>
      </div>
    </AppShell>
  );
}
