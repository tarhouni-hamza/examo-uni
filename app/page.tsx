import Link from "next/link";
import {
  ArrowRight,
  Brain,
  CalendarCheck,
  ChartNoAxesCombined,
  CheckCircle2,
  Clock3,
  GraduationCap,
  Layers3,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
const features = [
  {
    icon: CalendarCheck,
    title: "A plan that fits real life",
    text: "Break a big syllabus into manageable daily sessions. Adjust the plan when life gets in the way.",
  },
  {
    icon: Brain,
    title: "Remember more, passively less",
    text: "Use flashcards, active recall and spaced repetition to make revision stick.",
  },
  {
    icon: Clock3,
    title: "Practice under exam conditions",
    text: "Build timed quizzes and mock exams from your own questions and course materials.",
  },
  {
    icon: ChartNoAxesCombined,
    title: "Know what to work on next",
    text: "Track accuracy, coverage and consistency. Find weak topics before exam day.",
  },
];
export default function Home() {
  return (
    <main className="overflow-hidden bg-[#fbfcfa]">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-6">
        <Link href="/" className="flex items-center gap-2 text-xl font-bold">
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-brand text-white">
            <GraduationCap size={21} />
          </span>
          examo<span className="text-brand">.</span>
        </Link>
        <div className="hidden items-center gap-8 text-sm text-muted md:flex">
          <a href="#features">Features</a>
          <a href="#how">How it works</a>
          <Link href="/pricing">Pricing</Link>
        </div>
        <div className="flex items-center gap-3">
          <Link
            href="/login"
            className="hidden px-3 py-2 text-sm font-medium sm:block"
          >
            Log in
          </Link>
          <Link
            href="/signup"
            className="rounded-xl bg-brand px-4 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-brand-dark"
          >
            Start free <ArrowRight className="ml-1 inline" size={15} />
          </Link>
        </div>
      </nav>
      <section className="relative mx-auto grid max-w-7xl items-center gap-12 px-6 pb-24 pt-16 lg:grid-cols-[1.02fr_.98fr] lg:pt-24">
        <div className="absolute -right-40 -top-40 h-[500px] w-[500px] rounded-full bg-brand-soft/70 blur-3xl" />
        <div className="relative">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-brand/15 bg-white px-3 py-1.5 text-xs font-semibold text-brand-dark">
            <Sparkles size={14} /> A calmer way to prepare
          </div>
          <h1 className="max-w-2xl text-5xl font-semibold leading-[1.08] tracking-[-.045em] text-ink sm:text-6xl">
            Turn exam chaos into a{" "}
            <span className="text-brand">daily plan.</span>
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-8 text-muted">
            Your syllabus, practice and progress — in one focused workspace.
            Know what to study today, and why it matters.
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-4">
            <Link
              href="/signup"
              className="rounded-xl bg-brand px-6 py-3.5 text-sm font-semibold text-white shadow-soft hover:bg-brand-dark"
            >
              Build my study plan{" "}
              <ArrowRight className="ml-2 inline" size={16} />
            </Link>
            <a
              href="#how"
              className="rounded-xl border border-black/10 bg-white px-6 py-3.5 text-sm font-semibold text-ink hover:bg-paper"
            >
              See how it works
            </a>
          </div>
          <div className="mt-9 flex items-center gap-3 text-xs text-muted">
            <ShieldCheck size={16} className="text-brand" /> Your materials stay
            yours. No guaranteed-results promises.
          </div>
        </div>
        <div className="relative rounded-[28px] border border-black/5 bg-white p-5 shadow-[0_24px_80px_rgba(24,65,56,.12)] sm:p-7">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs font-medium text-muted">
                MONDAY, 07 DECEMBER
              </p>
              <h3 className="mt-1 text-xl font-semibold">
                Your study overview
              </h3>
            </div>
            <div className="rounded-xl bg-brand-soft p-2.5 text-brand">
              <Layers3 size={20} />
            </div>
          </div>
          <div className="mt-6 grid grid-cols-3 gap-3">
            {[
              ["12", "Days left"],
              ["68%", "Coverage"],
              ["8", "Due today"],
            ].map(([v, l]) => (
              <div key={l} className="rounded-2xl bg-paper p-3">
                <div className="text-2xl font-semibold">{v}</div>
                <div className="mt-1 text-[11px] text-muted">{l}</div>
              </div>
            ))}
          </div>
          <div className="mt-6 rounded-2xl border border-black/5 p-4">
            <div className="mb-3 flex items-center justify-between">
              <span className="text-sm font-semibold">Today&apos;s focus</span>
              <span className="text-xs text-brand">2 of 3 done</span>
            </div>
            {[
              ["Linear algebra review", "25 min", true],
              ["Circuit analysis practice", "20 min", true],
              ["Probability active recall", "30 min", false],
            ].map(([t, m, d]) => (
              <div
                key={String(t)}
                className="flex items-center gap-3 border-t border-black/5 py-3"
              >
                <CheckCircle2
                  size={18}
                  className={d ? "text-brand" : "text-black/15"}
                />
                <span className="flex-1 text-sm">{t}</span>
                <span className="text-xs text-muted">{m}</span>
              </div>
            ))}
          </div>
          <div className="mt-4 flex items-center gap-3 rounded-2xl bg-[#f0f6f3] p-4">
            <div className="rounded-xl bg-white p-2 text-brand">
              <Brain size={19} />
            </div>
            <div>
              <p className="text-sm font-semibold">
                8 questions ready to review
              </p>
              <p className="mt-0.5 text-xs text-muted">
                A little recall goes a long way.
              </p>
            </div>
            <ArrowRight size={16} className="ml-auto text-brand" />
          </div>
        </div>
      </section>
      <section id="features" className="border-y border-black/5 bg-white py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="max-w-xl">
            <p className="text-xs font-bold uppercase tracking-[.18em] text-brand">
              A system, not another to-do list
            </p>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">
              Study with intention.
              <br />
              Measure what matters.
            </h2>
            <p className="mt-4 leading-7 text-muted">
              Examo helps you move from collecting materials to building real
              exam readiness, one useful session at a time.
            </p>
          </div>
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {features.map((f) => (
              <article
                key={f.title}
                className="rounded-2xl border border-black/5 bg-[#fbfcfa] p-6"
              >
                <div className="mb-5 grid h-11 w-11 place-items-center rounded-xl bg-brand-soft text-brand">
                  <f.icon size={21} />
                </div>
                <h3 className="font-semibold">{f.title}</h3>
                <p className="mt-2 text-sm leading-6 text-muted">{f.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section id="how" className="mx-auto max-w-7xl px-6 py-24">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="text-xs font-bold uppercase tracking-[.18em] text-brand">
              Start where you are
            </p>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">
              Your course material.
              <br />A clearer way forward.
            </h2>
            <p className="mt-4 max-w-lg leading-7 text-muted">
              Add your subjects and exam dates. Examo helps organize your
              revision. You can start before uploading a single document.
            </p>
            <ul className="mt-7 space-y-4">
              {[
                "Choose your subjects and exam dates",
                "Set the time you can realistically study",
                "Follow, edit and improve your daily plan",
              ].map((x) => (
                <li key={x} className="flex items-center gap-3 text-sm">
                  <CheckCircle2 className="text-brand" size={19} />
                  {x}
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-3xl bg-[#eaf3ef] p-8 sm:p-10">
            <div className="text-sm font-semibold text-brand-dark">
              Built for demanding study paths
            </div>
            <div className="mt-6 space-y-3">
              {[
                ["Engineering", "Problems, formulas and concepts"],
                ["Medicine & health", "Cases, recall and clinical concepts"],
                ["Law", "Legal reasoning and case analysis"],
              ].map(([a, b], i) => (
                <div
                  key={a}
                  className="flex items-center gap-4 rounded-2xl bg-white p-4"
                >
                  <span className="grid h-10 w-10 place-items-center rounded-xl bg-brand-soft font-semibold text-brand">
                    0{i + 1}
                  </span>
                  <div>
                    <div className="font-semibold">{a}</div>
                    <div className="mt-1 text-xs text-muted">{b}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
      <footer className="border-t border-black/5 bg-white">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-5 px-6 py-9 text-sm text-muted sm:flex-row">
          <Link href="/" className="font-bold text-ink">
            examo.
          </Link>
          <div className="flex flex-wrap gap-5">
            <Link href="/pricing">Pricing</Link>
            <Link href="/privacy">Privacy</Link>
            <Link href="/terms">Terms</Link>
            <Link href="/login">Log in</Link>
          </div>
          <span>Made for focused learning.</span>
        </div>
      </footer>
    </main>
  );
}
