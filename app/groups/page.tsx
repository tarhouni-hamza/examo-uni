import { FeaturePage } from "@/components/feature-page";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import { redirect } from "next/navigation";
import { randomBytes } from "node:crypto";
import { revalidatePath } from "next/cache";

async function createGroup(formData: FormData) {
  "use server";
  const session = await auth();
  if (!session?.user?.id) redirect("/login");
  const name = String(formData.get("name") ?? "").trim();
  const challengeTarget = Number(formData.get("challengeTarget") ?? 3);
  if (
    name.length < 2 ||
    name.length > 80 ||
    !Number.isInteger(challengeTarget) ||
    challengeTarget < 1 ||
    challengeTarget > 10
  )
    redirect("/groups?error=invalid");
  await prisma.studyGroup.create({
    data: {
      name,
      inviteCode: randomBytes(5).toString("hex").toUpperCase(),
      createdById: session.user.id,
      challengeTarget,
      members: { create: { userId: session.user.id } },
    },
  });
  revalidatePath("/groups");
  redirect("/groups?created=1");
}

async function joinGroup(formData: FormData) {
  "use server";
  const session = await auth();
  if (!session?.user?.id) redirect("/login");
  const inviteCode = String(formData.get("inviteCode") ?? "")
    .trim()
    .toUpperCase();
  if (!/^[A-F0-9]{10}$/.test(inviteCode)) redirect("/groups?error=code");
  const group = await prisma.studyGroup.findUnique({
    where: { inviteCode },
    select: { id: true },
  });
  if (!group) redirect("/groups?error=notfound");
  try {
    await prisma.groupMember.create({
      data: { groupId: group.id, userId: session.user.id },
    });
  } catch (error) {
    if (
      typeof error === "object" &&
      error !== null &&
      "code" in error &&
      error.code === "P2002"
    )
      redirect("/groups?error=member");
    throw error;
  }
  revalidatePath("/groups");
  redirect("/groups?joined=1");
}

export default async function Groups({
  searchParams,
}: {
  searchParams: Promise<{ error?: string; created?: string; joined?: string }>;
}) {
  const s = await auth();
  if (!s?.user?.id) redirect("/login");
  const [{ error, created, joined }, groups] = await Promise.all([
    searchParams,
    prisma.groupMember.findMany({
      where: { userId: s.user.id },
      include: { group: { include: { members: true } } },
    }),
  ]);
  return (
    <FeaturePage
      title="Study groups"
      description="Stay accountable with people who are working toward their own goals, too."
    >
      <div className="mt-6 grid gap-4 md:grid-cols-2">
        <form
          action={createGroup}
          className="rounded-2xl border border-black/5 bg-white p-5"
        >
          <h2 className="font-semibold">Create a study group</h2>
          <p className="mt-1 text-xs text-muted">
            Invite friends with a private code.
          </p>
          <label className="mt-4 block text-sm font-medium">
            Group name
            <input
              name="name"
              minLength={2}
              maxLength={80}
              required
              className="mt-2 w-full rounded-xl border border-black/10 px-3 py-2.5"
              placeholder="Biology study circle"
            />
          </label>
          <label className="mt-3 block text-sm font-medium">
            Daily session goal
            <select
              name="challengeTarget"
              defaultValue="3"
              className="mt-2 w-full rounded-xl border border-black/10 px-3 py-2.5"
            >
              {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((value) => (
                <option key={value} value={value}>
                  {value} sessions
                </option>
              ))}
            </select>
          </label>
          <button className="mt-4 rounded-xl bg-brand px-4 py-2.5 text-sm font-semibold text-white">
            Create group
          </button>
        </form>
        <form
          action={joinGroup}
          className="rounded-2xl border border-black/5 bg-white p-5"
        >
          <h2 className="font-semibold">Join with an invite code</h2>
          <p className="mt-1 text-xs text-muted">
            Ask a group member to share their 10 character code.
          </p>
          <label className="mt-4 block text-sm font-medium">
            Invite code
            <input
              name="inviteCode"
              required
              minLength={10}
              maxLength={10}
              autoCapitalize="characters"
              className="mt-2 w-full rounded-xl border border-black/10 px-3 py-2.5 font-mono uppercase"
              placeholder="A1B2C3D4E5"
            />
          </label>
          <button className="mt-4 rounded-xl border border-brand/25 px-4 py-2.5 text-sm font-semibold text-brand hover:bg-brand-soft">
            Join group
          </button>
        </form>
      </div>
      {(error || created || joined) && (
        <p
          role={error ? "alert" : "status"}
          className={`mt-4 text-sm ${error ? "text-red-700" : "text-brand-dark"}`}
        >
          {error === "invalid"
            ? "Enter a valid group name and session goal."
            : error === "code"
              ? "Invite codes have 10 letters or numbers."
              : error === "notfound"
                ? "We couldn’t find a group with that invite code."
                : error === "member"
                  ? "You’re already in this group."
                  : created
                    ? "Your group is ready. Share its invite code with friends."
                    : joined
                      ? "You joined the group."
                      : ""}
        </p>
      )}
      <div className="mt-8 grid gap-4 md:grid-cols-2">
        {groups.map((m) => (
          <div key={m.id} className="rounded-2xl bg-white p-6">
            <h2 className="font-semibold">{m.group.name}</h2>
            <p className="mt-2 text-sm text-muted">
              {m.group.members.length} members · {m.group.challengeTarget}{" "}
              sessions daily challenge
            </p>
            <p className="mt-4 text-xs text-muted">
              Invite code:{" "}
              <span className="font-mono font-semibold text-ink">
                {m.group.inviteCode}
              </span>
            </p>
          </div>
        ))}
      </div>
      {!groups.length && (
        <div className="mt-8 rounded-2xl border border-dashed border-black/10 bg-white p-10 text-center">
          <h2 className="font-semibold">Study is better with support</h2>
          <p className="mt-2 text-sm text-muted">
            Create or join a group using an invite code. Group activity will
            never expose private notes.
          </p>
        </div>
      )}
    </FeaturePage>
  );
}
