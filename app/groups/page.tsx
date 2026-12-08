import { FeaturePage } from "@/components/feature-page";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import { redirect } from "next/navigation";
export default async function Groups() {
  const s = await auth();
  if (!s?.user?.id) redirect("/login");
  const groups = await prisma.groupMember.findMany({
    where: { userId: s.user.id },
    include: { group: { include: { members: true } } },
  });
  return (
    <FeaturePage
      title="Study groups"
      description="Stay accountable with people who are working toward their own goals, too."
    >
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
          <p className="mt-4 text-xs text-muted">
            Group creation and invitations are part of the next implementation
            increment.
          </p>
        </div>
      )}
    </FeaturePage>
  );
}
