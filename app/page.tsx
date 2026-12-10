import Link from "next/link";
import HeroWorkspacePreview from "@/components/HeroWorkspacePreview";
import {
  ArrowUpRight,
  Brain,
  CalendarDays,
  ChartNoAxesCombined,
  Check,
  GraduationCap,
  ShieldCheck,
} from "lucide-react";

const features = [
  {
    icon: CalendarDays,
    title: "Make a plan that fits",
    description:
      "Add your exam dates and turn a big course into smaller sessions you can move when your week changes.",
  },
  {
    icon: Brain,
    title: "Practice active recall",
    description:
      "Use flashcards and questions to check what you remember, then spend more time on the topics that need it.",
  },
  {
    icon: ChartNoAxesCombined,
    title: "See your progress clearly",
    description:
      "Keep your study sessions, topic progress, and review work together in your own account.",
  },
];

const steps = [
  {
    number: "01",
    title: "Add your courses",
    description: "Start with one subject and an exam date, if you have one.",
  },
  {
    number: "02",
    title: "Choose a realistic rhythm",
    description: "Make a plan around the time you can actually study.",
  },
  {
    number: "03",
    title: "Study, review, adjust",
    description: "Practice what matters and update your plan as you go.",
  },
];

const faq = [
  {
    question: "Does Examo come with course material?",
    answer:
      "Examo works directly with your actual lecture slides, notes, and exam dates—zero generic filler.",
  },
  {
    question: "What happens after I create an account?",
    answer:
      "You start with a personal, empty workspace. Add your subjects and build it up at your own pace.",
  },
  {
    question: "Can I start for free?",
    answer: "Yes. The core study planner is free to use.",
  },
];

const websiteStructuredData = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "Examo",
  url: process.env.NEXT_PUBLIC_APP_URL || "https://examoapp.vercel.app",
  description:
    "A calm, personal study planner for university courses, exam revision, active recall and progress.",
};

function Logo() {
  return (
    <Link
      href="/"
      className="inline-flex items-center gap-2.5"
      aria-label="Examo home"
    >
      <span className="grid h-10 w-10 place-items-center rounded-2xl bg-brand text-white shadow-sm">
        <GraduationCap size={21} strokeWidth={2.2} aria-hidden="true" />
      </span>
      <span className="text-[21px] font-bold tracking-tight text-white">
        examo
      </span>
    </Link>
  );
}

export default function Home() {
  return (
    <main className="overflow-hidden bg-[#080b14] text-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(websiteStructuredData).replace(
            /</g,
            "\\u003c",
          ),
        }}
      />

      <header className="sticky top-0 z-50 border-b border-white/10 bg-[#080b14]/90 text-white shadow-[0_8px_28px_rgba(0,0,0,.18)] backdrop-blur-md transition-all">
        <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between gap-4 px-5 sm:px-8 lg:px-10">
          <Logo />
          <nav
            aria-label="Main navigation"
            className="hidden items-center gap-8 text-sm font-medium text-slate-300 md:flex"
          >
            <a className="transition-colors hover:text-white" href="#features">
              Features
            </a>
            <a
              className="transition-colors hover:text-white"
              href="#how-it-works"
            >
              How it works
            </a>
            <a className="transition-colors hover:text-white" href="#faq">
              FAQ
            </a>
          </nav>
          <div className="flex shrink-0 items-center gap-2 sm:gap-3">
            <Link
              href="/admin"
              className="inline-flex min-h-10 items-center gap-1.5 rounded-xl border border-white/15 bg-white/[.06] px-3 text-sm font-semibold text-slate-200 transition-colors hover:border-white/30 hover:bg-white/10 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand"
            >
              <ShieldCheck size={15} aria-hidden="true" />
              Admin
            </Link>
            <Link
              href="/login"
              className="hidden min-h-10 items-center rounded-xl px-3 text-sm font-semibold text-white transition-colors hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand sm:inline-flex"
            >
              Log in
            </Link>
            <Link
              href="/signup"
              className="button-primary min-h-10 px-4 py-2.5 sm:px-5 active:scale-[0.98] duration-200 ease-out motion-reduce:transition-none"
            >
              Start planning for free{" "}
              <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </header>

      <section className="landing-hero relative isolate overflow-hidden border-b border-white/10 bg-[#080b14] text-white">
        <div
          aria-hidden="true"
          className="landing-glow pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_76%_25%,_rgba(58,77,255,.26),_transparent_36%),radial-gradient(ellipse_at_25%_100%,_rgba(53,70,180,.16),_transparent_42%)]"
        />
        <div
          aria-hidden="true"
          className="landing-hero-grid pointer-events-none absolute inset-0 -z-10 opacity-30"
        />
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 pb-16 pt-12 sm:px-8 sm:pb-24 sm:pt-16 lg:grid-cols-[.92fr_1.08fr] lg:gap-10 lg:px-10 lg:pb-28 lg:pt-20">
          <div className="relative z-10 max-w-2xl">
            <span className="landing-enter inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[.06] px-3.5 py-2 text-[11px] font-semibold tracking-[.16em] text-indigo-200 shadow-sm">
              BUILT FOR UNIVERSITY EXAMS
            </span>
            <h1 className="landing-enter landing-delay-1 mt-6 max-w-[15ch] text-[42px] font-semibold leading-[1.08] tracking-tight text-white sm:text-6xl lg:text-[66px]">
              Turn your syllabus into a{" "}
              <span className="landing-title-glow">daily study plan.</span>
            </h1>
            <p className="landing-enter landing-delay-2 mt-6 max-w-xl text-base leading-7 text-slate-300 sm:text-lg sm:leading-8">
              Organize your courses, schedule realistic revision sessions, and
              track active recall—all in one calm workspace built around your
              real week.
            </p>
            <div className="landing-enter landing-delay-3 mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/signup"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-[#4057ff] px-6 py-3 text-sm font-semibold text-white shadow-[0_8px_32px_rgba(64,87,255,.32)] transition duration-200 ease-out hover:-translate-y-0.5 hover:bg-[#5368ff] active:scale-[0.98] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white motion-reduce:transition-none"
              >
                Start planning for free{" "}
                <ArrowUpRight size={17} aria-hidden="true" />
              </Link>
              <a
                href="#how-it-works"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-white/20 bg-white/[.04] px-6 py-3 text-sm font-semibold text-white transition duration-200 ease-out hover:border-white/40 hover:bg-white/[.08] active:scale-[0.98] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white motion-reduce:transition-none"
              >
                See how it works
              </a>
            </div>
            <div className="landing-enter landing-delay-3 mt-6 flex flex-wrap gap-x-5 gap-y-2 text-xs font-medium text-slate-300">
              <span className="inline-flex items-center gap-1.5">
                <Check
                  size={14}
                  className="text-indigo-300"
                  aria-hidden="true"
                />{" "}
                Start with one subject
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Check
                  size={14}
                  className="text-indigo-300"
                  aria-hidden="true"
                />{" "}
                Free plan available
              </span>
            </div>
          </div>
          <HeroWorkspacePreview />
        </div>
      </section>

      <section
        aria-label="Study methods"
        className="border-b border-white/10 bg-[#0c1224]"
      >
        <div className="mx-auto grid max-w-7xl divide-y divide-white/10 px-5 py-5 sm:px-8 md:grid-cols-3 md:divide-x md:divide-y-0 lg:px-10">
          <article className="py-4 md:px-6 md:py-2 md:first:pl-0">
            <h2 className="text-sm font-semibold text-white">
              Spaced Repetition
            </h2>
            <p className="mt-1 text-sm text-slate-400">
              Timed review intervals before you forget
            </p>
          </article>
          <article className="py-4 md:px-6 md:py-2">
            <h2 className="text-sm font-semibold text-white">Active Recall</h2>
            <p className="mt-1 text-sm text-slate-400">
              Self-testing built into every session
            </p>
          </article>
          <article className="py-4 md:px-6 md:py-2 md:last:pr-0">
            <h2 className="text-sm font-semibold text-white">
              Adaptive Scheduling
            </h2>
            <p className="mt-1 text-sm text-slate-400">
              Build a plan around the time you have
            </p>
          </article>
        </div>
      </section>

      <section
        id="features"
        className="scroll-mt-24 bg-[#080b14] py-20 text-white sm:py-24"
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="grid gap-6 md:grid-cols-[1fr_.7fr] md:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[.16em] text-blue-300">
                A practical study system
              </p>
              <h2 className="mt-4 text-3xl font-semibold tracking-[-.04em] text-white sm:text-4xl">
                Everything has a place. Your next step stays clear.
              </h2>
            </div>
            <p className="max-w-lg text-sm leading-6 text-slate-400 md:justify-self-end">
              Examo brings the routine around your studies together, so it is
              easier to know what to work on and where you left off.
            </p>
          </div>
          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {features.map((feature, index) => (
              <article
                key={feature.title}
                className="group rounded-2xl border border-white/10 bg-[#10182f] p-6 transition-all duration-200 ease-out hover:-translate-y-0.5 hover:border-blue-300/25 hover:bg-[#151f3d] hover:shadow-lift active:scale-[0.99] motion-reduce:transition-none sm:p-7"
              >
                <div className="flex items-center justify-between">
                  <span className="grid h-12 w-12 place-items-center rounded-2xl bg-blue-400/10 text-blue-200 transition-transform group-hover:scale-105">
                    <feature.icon size={21} aria-hidden="true" />
                  </span>
                  <span className="text-xs font-semibold tabular-nums text-slate-500">
                    0{index + 1}
                  </span>
                </div>
                <h3 className="mt-7 text-base font-semibold tracking-tight text-white">
                  {feature.title}
                </h3>
                <p className="mt-2 text-sm leading-6 text-slate-400">
                  {feature.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section
        id="how-it-works"
        className="scroll-mt-24 border-y border-white/10 bg-[#0b1122] py-20 text-white sm:py-24"
      >
        <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-[.78fr_1.22fr] lg:items-center lg:gap-20 lg:px-10">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[.16em] text-blue-300">
              Simple by design
            </p>
            <h2 className="mt-4 text-3xl font-semibold tracking-[-.04em] text-white sm:text-4xl">
              Start where you are. Keep adjusting as you go.
            </h2>
            <p className="mt-4 max-w-lg text-sm leading-7 text-slate-400 sm:text-base">
              You do not need a perfect timetable or every note ready. Begin
              with one course, then add detail when it is useful.
            </p>
            <Link
              href="/signup"
              className="mt-6 inline-flex min-h-11 items-center gap-2 rounded-lg font-semibold text-blue-300 transition-colors hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand"
            >
              Start planning for free{" "}
              <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
          </div>
          <div className="relative">
            <div
              aria-hidden="true"
              className="absolute bottom-8 left-[2.125rem] top-8 hidden w-px bg-blue-300/20 sm:block"
            />
            <ol className="relative space-y-3">
              {steps.map((step) => (
                <li
                  key={step.number}
                  className="relative flex gap-4 rounded-2xl border border-white/10 bg-[#10182f] p-5 shadow-sm transition duration-200 ease-out hover:-translate-y-0.5 hover:bg-[#151f3d] hover:shadow-lift active:scale-[0.99] motion-reduce:transition-none sm:gap-5 sm:p-6"
                >
                  <span className="relative z-10 grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-blue-400/10 text-sm font-bold tabular-nums text-blue-200">
                    {step.number}
                  </span>
                  <div className="pt-0.5">
                    <h3 className="text-sm font-semibold text-white">
                      {step.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-6 text-slate-400">
                      {step.description}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section
        id="faq"
        className="scroll-mt-24 bg-[#080b14] py-20 text-white sm:py-24"
      >
        <div className="mx-auto grid max-w-7xl gap-10 px-5 sm:px-8 lg:grid-cols-[.7fr_1.3fr] lg:gap-20 lg:px-10">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[.16em] text-blue-300">
              Good to know
            </p>
            <h2 className="mt-4 text-3xl font-semibold tracking-[-.04em] text-white sm:text-4xl">
              A few useful answers.
            </h2>
            <p className="mt-4 max-w-sm text-sm leading-6 text-slate-400">
              Clear expectations make for a better start.
            </p>
          </div>
          <div className="divide-y divide-white/10 border-y border-white/10">
            {faq.map((item) => (
              <details key={item.question} className="group py-5">
                <summary className="flex min-h-10 cursor-pointer list-none items-center justify-between gap-5 text-sm font-semibold text-white marker:hidden focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand">
                  {item.question}
                  <span
                    className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-blue-400/10 text-lg font-normal text-blue-200 transition-transform group-open:rotate-45"
                    aria-hidden="true"
                  >
                    +
                  </span>
                </summary>
                <p className="max-w-2xl pt-2 pr-10 text-sm leading-6 text-slate-400">
                  {item.answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#080b14] px-5 pb-16 sm:px-8 sm:pb-20 lg:px-10">
        <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[28px] bg-[#263fd9] px-6 py-12 text-white shadow-lift sm:rounded-[32px] sm:px-12 sm:py-16 lg:px-16">
          <div
            aria-hidden="true"
            className="absolute -right-16 -top-28 h-80 w-80 rounded-full border border-white/10"
          />
          <div
            aria-hidden="true"
            className="absolute -right-1 -top-16 h-56 w-56 rounded-full border border-white/10"
          />
          <div className="relative max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[.16em] text-[#dbe2ff]">
              One clear next step
            </p>
            <h2 className="mt-4 text-3xl font-semibold tracking-[-.04em] sm:text-4xl">
              Make a little more room for focused study.
            </h2>
            <p className="mt-4 max-w-xl text-sm leading-7 text-white/75">
              Bring your courses together and make it easier to begin your next
              session.
            </p>
            <Link
              href="/signup"
              className="mt-7 inline-flex min-h-12 items-center gap-2 rounded-xl border border-white/25 bg-[#182b78] px-5 py-3 text-sm font-semibold text-white transition duration-200 ease-out hover:bg-[#3148ca] active:scale-[0.98] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white motion-reduce:transition-none"
            >
              Start planning for free{" "}
              <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      <footer className="border-t border-white/10 bg-[#080b14] text-white">
        <div className="mx-auto flex max-w-7xl flex-col gap-5 px-5 py-8 sm:flex-row sm:items-center sm:justify-between sm:px-8 lg:px-10">
          <Logo />
          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap gap-x-5 gap-y-2 text-sm text-slate-400"
          >
            <Link
              className="transition-colors hover:text-white"
              href="/privacy"
            >
              Privacy
            </Link>
            <Link className="transition-colors hover:text-white" href="/terms">
              Terms
            </Link>
            <Link className="transition-colors hover:text-white" href="/login">
              Log in
            </Link>
          </nav>
          <span className="text-xs text-slate-500">
            © 2026 Hamza Tarhouni. All rights reserved.
          </span>
        </div>
      </footer>
    </main>
  );
}
