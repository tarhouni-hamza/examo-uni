import Link from "next/link";
import { ArrowLeft, ArrowRight, Check, GraduationCap } from "lucide-react";

const plans = [
  {
    name: "Free",
    price: "0 TND",
    description: "A complete place to build your study routine.",
    availability: "Available now",
    current: true,
    features: [
      "Subjects and chapters",
      "Basic study planning",
      "Flashcards and quizzes",
      "Progress overview",
    ],
  },
  {
    name: "Student Pro",
    price: "Coming soon",
    description: "More tools for intensive exam periods.",
    availability: "Not available yet",
    current: false,
    features: [
      "Everything in Free",
      "Advanced study analytics",
      "AI-assisted content tools",
      "Extended mock exams",
    ],
  },
  {
    name: "Group",
    price: "Coming soon",
    description: "A shared space for study teams.",
    availability: "Not available yet",
    current: false,
    features: [
      "Everything in Pro",
      "Group challenges",
      "Shared accountability",
      "Tutor tools",
    ],
  },
];

export default function Pricing() {
  return (
    <main className="min-h-screen bg-paper px-5 py-8 sm:px-8 sm:py-12">
      <div className="mx-auto max-w-6xl">
        <header className="flex items-center justify-between">
          <Link
            href="/"
            className="inline-flex items-center gap-2.5"
            aria-label="Examo home"
          >
            <span className="grid h-9 w-9 place-items-center rounded-xl bg-brand text-white">
              <GraduationCap size={19} aria-hidden="true" />
            </span>
            <span className="font-bold tracking-tight text-ink">
              examo<span className="text-brand">.</span>
            </span>
          </Link>
          <Link
            href="/"
            className="inline-flex min-h-10 items-center gap-2 rounded-lg px-3 text-sm font-medium text-muted transition-colors hover:bg-white hover:text-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand"
          >
            <ArrowLeft size={15} aria-hidden="true" /> Back to home
          </Link>
        </header>

        <section className="mx-auto mt-16 max-w-2xl text-center sm:mt-20">
          <p className="page-eyebrow">Simple plans</p>
          <h1 className="mt-4 text-4xl font-semibold tracking-[-.045em] text-ink sm:text-5xl">
            Start with what you need.
          </h1>
          <p className="mx-auto mt-4 max-w-xl text-sm leading-6 text-muted sm:text-base">
            The core study workflow is free to use. Optional plans are shown for
            transparency; they are not available to purchase yet.
          </p>
        </section>

        <div className="mt-10 grid gap-4 md:grid-cols-3 md:items-stretch">
          {plans.map((plan) => (
            <section
              key={plan.name}
              className={`flex flex-col rounded-3xl border bg-white p-6 shadow-soft sm:p-7 ${plan.current ? "border-brand/35 ring-1 ring-brand/10" : "border-black/5"}`}
            >
              <div className="flex items-center justify-between gap-3">
                <h2 className="text-lg font-semibold tracking-tight text-ink">
                  {plan.name}
                </h2>
                <span
                  className={`rounded-full px-2.5 py-1 text-[11px] font-semibold ${plan.current ? "bg-brand-soft text-brand-dark" : "bg-paper text-muted"}`}
                >
                  {plan.availability}
                </span>
              </div>
              <p className="mt-5 text-3xl font-semibold tracking-tight text-ink">
                {plan.price}
              </p>
              <p className="mt-2 min-h-12 text-sm leading-6 text-muted">
                {plan.description}
              </p>
              <ul className="mt-6 flex-1 space-y-3 border-t border-black/5 pt-5">
                {plan.features.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-start gap-2.5 text-sm text-ink"
                  >
                    <Check
                      size={16}
                      className="mt-0.5 shrink-0 text-brand"
                      aria-hidden="true"
                    />
                    {feature}
                  </li>
                ))}
              </ul>
              {plan.current ? (
                <Link href="/signup" className="button-primary mt-7 w-full">
                  Start for free <ArrowRight size={16} aria-hidden="true" />
                </Link>
              ) : (
                <button
                  type="button"
                  disabled
                  className="mt-7 min-h-12 w-full rounded-xl border border-black/5 bg-paper px-4 py-3 text-sm font-semibold text-muted"
                >
                  Coming soon
                </button>
              )}
            </section>
          ))}
        </div>
        <p className="mx-auto mt-7 max-w-2xl text-center text-xs leading-5 text-muted">
          Paid plans cannot be purchased yet. Examo does not collect payment
          information.
        </p>
      </div>
    </main>
  );
}
