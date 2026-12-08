import Link from "next/link";

export default function NotFound() {
  return (
    <main className="grid min-h-screen place-items-center bg-paper p-6 text-center">
      <div>
        <p className="text-sm font-semibold text-brand">404 · Not found</p>
        <h1 className="mt-3 text-3xl font-semibold">
          This page isn&apos;t here.
        </h1>
        <p className="mt-2 text-sm text-muted">
          The page may have moved, or the link may be incorrect.
        </p>
        <Link
          href="/"
          className="mt-6 inline-block rounded-xl bg-brand px-5 py-3 text-sm font-semibold text-white"
        >
          Back to Examo
        </Link>
      </div>
    </main>
  );
}
