import { FeaturePage } from "@/components/feature-page";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import { redirect } from "next/navigation";
import { FileText } from "lucide-react";
import { revalidatePath } from "next/cache";

async function addPaper(formData: FormData) {
  "use server";
  const session = await auth();
  if (!session?.user?.id) redirect("/login");
  const title = String(formData.get("title") ?? "").trim();
  const rawUrl = String(formData.get("fileUrl") ?? "").trim();
  const yearText = String(formData.get("year") ?? "").trim();
  let url: URL;
  try {
    url = new URL(rawUrl);
  } catch {
    redirect("/past-papers?error=invalid");
  }
  if (title.length < 2 || title.length > 120 || url!.protocol !== "https:")
    redirect("/past-papers?error=invalid");
  const year = yearText ? Number(yearText) : null;
  if (
    year !== null &&
    (!Number.isInteger(year) ||
      year < 1900 ||
      year > new Date().getFullYear() + 2)
  )
    redirect("/past-papers?error=invalid");
  await prisma.pastPaper.create({
    data: {
      userId: session.user.id,
      title,
      year,
      fileUrl: url!.toString(),
      mimeType: url!.pathname.toLowerCase().endsWith(".pdf")
        ? "application/pdf"
        : "text/html",
    },
  });
  revalidatePath("/past-papers");
  redirect("/past-papers?added=1");
}

export default async function PastPapers({
  searchParams,
}: {
  searchParams: Promise<{ error?: string; added?: string }>;
}) {
  const s = await auth();
  if (!s?.user?.id) redirect("/login");
  const [{ error, added }, papers] = await Promise.all([
    searchParams,
    prisma.pastPaper.findMany({
      where: { userId: s.user.id },
      orderBy: { createdAt: "desc" },
    }),
  ]);
  return (
    <FeaturePage
      title="Past papers"
      description="Keep your own past exams and revision resources organized. Examo does not claim to provide official university papers."
    >
      <form
        action={addPaper}
        className="mt-6 grid gap-3 rounded-2xl border border-black/5 bg-white p-5 sm:grid-cols-[1fr_1fr_120px_auto] sm:items-end"
      >
        <label className="text-sm font-medium">
          Paper title
          <input
            name="title"
            required
            minLength={2}
            maxLength={120}
            className="mt-2 w-full rounded-xl border border-black/10 px-3 py-2.5"
            placeholder="Final exam, Biology"
          />
        </label>
        <label className="text-sm font-medium">
          Secure link
          <input
            name="fileUrl"
            type="url"
            required
            pattern="https://.*"
            className="mt-2 w-full rounded-xl border border-black/10 px-3 py-2.5"
            placeholder="https://…"
          />
        </label>
        <label className="text-sm font-medium">
          Year
          <input
            name="year"
            type="number"
            min="1900"
            max={new Date().getFullYear() + 2}
            className="mt-2 w-full rounded-xl border border-black/10 px-3 py-2.5"
            placeholder="Optional"
          />
        </label>
        <button className="rounded-xl bg-brand px-4 py-2.5 text-sm font-semibold text-white">
          Add link
        </button>
      </form>
      {error && (
        <p role="alert" className="mt-3 text-sm text-red-700">
          Enter a title, year if known, and an https link.
        </p>
      )}
      {added && (
        <p role="status" className="mt-3 text-sm text-brand-dark">
          Paper link added to your library.
        </p>
      )}
      {papers.length ? (
        <div className="mt-6 space-y-3">
          {papers.map((paper) => (
            <article
              key={paper.id}
              className="flex flex-col gap-3 rounded-2xl border border-black/5 bg-white p-5 sm:flex-row sm:items-center sm:justify-between"
            >
              <div>
                <h2 className="font-semibold">{paper.title}</h2>
                <p className="mt-1 text-xs text-muted">
                  {paper.year ?? "Year not set"} · Added{" "}
                  {paper.createdAt.toLocaleDateString()}
                </p>
              </div>
              <a
                href={paper.fileUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm font-semibold text-brand"
              >
                Open paper <FileText size={16} />
              </a>
            </article>
          ))}
        </div>
      ) : (
        <div className="mt-6 rounded-2xl border border-dashed border-black/10 bg-white p-8 text-center">
          <FileText className="mx-auto text-brand" size={32} />
          <h2 className="mt-3 font-semibold">Your paper library</h2>
          <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-muted">
            No papers linked yet. Add a secure link to a resource you can
            access.
          </p>
        </div>
      )}
    </FeaturePage>
  );
}
