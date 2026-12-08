import Link from "next/link";
import { Check } from "lucide-react";
const plans = [
  {
    name: "Free",
    price: "0 TND",
    desc: "Start building better study habits.",
    items: [
      "Subjects and chapters",
      "Basic study planning",
      "Flashcards and quizzes",
      "Progress overview",
    ],
  },
  {
    name: "Student Pro",
    price: "Coming soon",
    desc: "More tools for intensive exam periods.",
    items: [
      "Everything in Free",
      "Advanced study analytics",
      "AI-assisted content tools",
      "Extended mock exams",
    ],
  },
  {
    name: "Group",
    price: "Coming soon",
    desc: "A shared space for study teams.",
    items: [
      "Everything in Pro",
      "Group challenges",
      "Shared accountability",
      "Tutor tools",
    ],
  },
];
export default function Pricing() {
  return (
    <main className="min-h-screen bg-paper px-5 py-16">
      <div className="mx-auto max-w-6xl">
        <Link href="/" className="font-bold">
          ← examo.
        </Link>
        <div className="mt-14 text-center">
          <p className="text-xs font-bold uppercase tracking-widest text-brand">
            Simple plans
          </p>
          <h1 className="mt-3 text-4xl font-semibold">
            Start free. Grow when ready.
          </h1>
          <p className="mt-3 text-muted">
            The core study workflow should be useful before you ever pay.
          </p>
        </div>
        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {plans.map((p) => (
            <section
              key={p.name}
              className="rounded-3xl border border-black/5 bg-white p-7"
            >
              <h2 className="font-semibold">{p.name}</h2>
              <p className="mt-4 text-3xl font-semibold">{p.price}</p>
              <p className="mt-2 min-h-10 text-sm text-muted">{p.desc}</p>
              <ul className="mt-7 space-y-3">
                {p.items.map((x) => (
                  <li key={x} className="flex gap-2 text-sm">
                    <Check size={17} className="text-brand" />
                    {x}
                  </li>
                ))}
              </ul>
              <Link
                href="/signup"
                className="mt-8 block rounded-xl bg-brand px-4 py-3 text-center text-sm font-semibold text-white"
              >
                Start free
              </Link>
            </section>
          ))}
        </div>
        <p className="mt-8 text-center text-xs text-muted">
          Paid plans are not available for purchase yet. No payment processing
          is enabled.
        </p>
      </div>
    </main>
  );
}
