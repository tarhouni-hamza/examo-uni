import Link from "next/link";

export default function Terms() {
  return (
    <main className="mx-auto max-w-3xl px-6 py-16">
      <Link href="/" className="font-bold">
        ← examo.
      </Link>
      <h1 className="mt-10 text-3xl font-semibold">Terms of service</h1>
      <p className="mt-2 text-sm text-muted">
        Last updated: December 7, 2026 · Draft terms for the MVP
      </p>
      <div className="prose prose-sm mt-8 max-w-none">
        <h2>Educational tool</h2>
        <p>
          Examo is a study organization and practice tool. It does not guarantee
          exam results, replace instructors, or provide official university
          answers.
        </p>
        <h2>Your content</h2>
        <p>
          You are responsible for the materials and questions you upload and
          must have the right to use them. Do not upload content that violates
          another person&apos;s rights or applicable law.
        </p>
        <h2>AI-generated content</h2>
        <p>
          AI-generated explanations, summaries, and questions may be incomplete
          or incorrect. Verify important information against trusted course
          materials and instructors.
        </p>
        <h2>Availability and accounts</h2>
        <p>
          We may update or discontinue features. You are responsible for
          maintaining account credential confidentiality and notifying the
          operator of suspected unauthorized access.
        </p>
        <h2>Before launch</h2>
        <p>
          These draft terms require review by a qualified legal professional and
          must identify the actual operator, contact details, governing law,
          dispute process, and service limitations before public use.
        </p>
      </div>
    </main>
  );
}
