import { FeaturePage } from "@/components/feature-page";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import { redirect } from "next/navigation";
import { FileText } from "lucide-react";
export default async function PastPapers() {
  const s = await auth();
  if (!s?.user?.id) redirect("/login");
  const papers = await prisma.pastPaper.findMany({
    where: { userId: s.user.id },
    orderBy: { createdAt: "desc" },
  });
  return (
    <FeaturePage
      title="Past papers"
      description="Keep your own past exams and revision resources organized. Examo does not claim to provide official university papers."
    >
      <div className="mt-8 rounded-2xl border border-dashed border-black/10 bg-white p-8 text-center">
        <FileText className="mx-auto text-brand" size={32} />
        <h2 className="mt-3 font-semibold">Your paper library</h2>
        <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-muted">
          {papers.length
            ? `${papers.length} papers are linked to your account.`
            : "No papers uploaded yet."}{" "}
          Secure file upload requires a configured private storage provider and
          is not enabled in this scaffold.
        </p>
      </div>
    </FeaturePage>
  );
}
