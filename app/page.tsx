import Link from "next/link";
import LandingPreview from "@/components/landing-preview";
import {
  ArrowRight,
  ArrowUpRight,
  Brain,
  CalendarDays,
  ChartNoAxesCombined,
  Check,
  GraduationCap,
  Sparkles,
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
      "No. You bring your own courses and study material. Examo helps you organize and practice it without inventing official course content or past papers.",
  },
  {
    question: "What happens after I create an account?",
    answer:
      "You start with a personal, empty workspace. Add your subjects and build it up at your own pace.",
  },
  {
    question: "Can I start for free?",
    answer:
      "Yes. The Free plan includes the core study workflow. Other plans are shown as coming soon and cannot be purchased yet.",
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
      <span className="text-[21px] font-bold tracking-tight text-ink">
        examo<span className="text-brand">.</span>
      </span>
    </Link>
  );
}

export default function Home() {
  return (
    <main className="overflow-hidden bg-paper text-ink">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(websiteStructuredData).replace(
            /</g,
            "\\u003c",
          ),
        }}
      />

      <header className="sticky top-0 z-40 border-b border-black/5 bg-white/85 backdrop-blur-xl">
        <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between gap-4 px-5 sm:px-8 lg:px-10">
          <Logo />
          <nav
            aria-label="Main navigation"
            className="hidden items-center gap-8 text-sm font-medium text-muted md:flex"
          >
            <a className="transition-colors hover:text-ink" href="#features">
              Features
            </a>
            <a className="transition-colors hover:text-ink" href="#how">
              How it works
            </a>
            <a className="transition-colors hover:text-ink" href="#faq">
              FAQ
            </a>
            <Link className="transition-colors hover:text-ink" href="/pricing">
              Pricing
            </Link>
          </nav>
          <div className="flex shrink-0 items-center gap-2 sm:gap-3">
            <Link
              href="/login"
              className="hidden min-h-10 items-center rounded-xl px-3 text-sm font-semibold text-ink transition-colors hover:bg-paper focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand sm:inline-flex"
            >
              Log in
            </Link>
            <Link
              href="/signup"
              className="button-primary min-h-10 px-4 py-2.5 sm:px-5"
            >
              Get started <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </header>

      <section className="relative isolate border-b border-black/5">
        <div
          aria-hidden="true"
          className="landing-glow pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_78%_24%,_rgba(31,111,99,.10),_transparent_38%)]"
        />
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 pb-16 pt-12 sm:px-8 sm:pb-24 sm:pt-16 lg:grid-cols-[.92fr_1.08fr] lg:gap-10 lg:px-10 lg:pb-28 lg:pt-20">
          <div className="relative z-10 max-w-2xl">
            <span className="landing-enter page-eyebrow inline-flex items-center gap-2 rounded-full border border-brand/15 bg-white px-3.5 py-2 shadow-sm">
              <Sparkles size={14} aria-hidden="true" /> Made for university exam
              prep
            </span>
            <h1 className="landing-enter landing-delay-1 mt-6 text-[42px] font-semibold leading-[1.06] tracking-[-.055em] text-ink sm:text-6xl lg:text-[66px]">
              Make your next exam feel{" "}
              <span className="text-brand">more manageable.</span>
            </h1>
            <p className="landing-enter landing-delay-2 mt-6 max-w-xl text-base leading-7 text-muted sm:text-lg sm:leading-8">
              Bring your courses, revision plan, flashcards and progress into
              one calm study space. Start small and shape it around your real
              week.
            </p>
            <div className="landing-enter landing-delay-3 mt-8 flex flex-col gap-3 sm:flex-row">
              <Link href="/signup" className="button-primary px-6">
                Create my study space{" "}
                <ArrowRight size={17} aria-hidden="true" />
              </Link>
              <a href="#how" className="button-secondary px-6">
                See how it works
              </a>
            </div>
            <div className="landing-enter landing-delay-3 mt-6 flex flex-wrap gap-x-5 gap-y-2 text-xs font-medium text-muted">
              <span className="inline-flex items-center gap-1.5">
                <Check size={14} className="text-brand" aria-hidden="true" />{" "}
                Start with one subject
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Check size={14} className="text-brand" aria-hidden="true" />{" "}
                Free plan available
              </span>
            </div>
            <div className="mt-10 grid max-w-xl grid-cols-3 border-t border-black/10 pt-5">
              <div className="pr-3">
                <p className="text-xs font-semibold text-ink">Plan</p>
                <p className="mt-1 text-[11px] leading-4 text-muted">
                  Break work into sessions
                </p>
              </div>
              <div className="border-l border-black/10 px-4">
                <p className="text-xs font-semibold text-ink">Practice</p>
                <p className="mt-1 text-[11px] leading-4 text-muted">
                  Recall what you learn
                </p>
              </div>
              <div className="border-l border-black/10 pl-4">
                <p className="text-xs font-semibold text-ink">Progress</p>
                <p className="mt-1 text-[11px] leading-4 text-muted">
                  See your study habits
                </p>
              </div>
            </div>
          </div>
          <LandingPreview />
        </div>
      </section>

      <section id="features" className="scroll-mt-24 bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="grid gap-6 md:grid-cols-[1fr_.7fr] md:items-end">
            <div className="max-w-2xl">
              <p className="page-eyebrow">A practical study system</p>
              <h2 className="mt-4 text-3xl font-semibold tracking-[-.04em] text-ink sm:text-4xl">
                Everything has a place. Your next step stays clear.
              </h2>
            </div>
            <p className="max-w-lg text-sm leading-6 text-muted md:justify-self-end">
              Examo brings the routine around your studies together, so it is
              easier to know what to work on and where you left off.
            </p>
          </div>
          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {features.map((feature, index) => (
              <article
                key={feature.title}
                className="group rounded-2xl border border-black/[.07] bg-[#fbfcfb] p-6 transition-all duration-200 hover:-translate-y-1 hover:border-brand/25 hover:bg-white hover:shadow-soft sm:p-7"
              >
                <div className="flex items-center justify-between">
                  <span className="grid h-12 w-12 place-items-center rounded-2xl bg-brand-soft text-brand transition-transform group-hover:scale-105">
                    <feature.icon size={21} aria-hidden="true" />
                  </span>
                  <span className="text-xs font-semibold tabular-nums text-muted/70">
                    0{index + 1}
                  </span>
                </div>
                <h3 className="mt-7 text-base font-semibold tracking-tight text-ink">
                  {feature.title}
                </h3>
                <p className="mt-2 text-sm leading-6 text-muted">
                  {feature.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section
        id="how"
        className="scroll-mt-24 border-y border-black/5 bg-paper py-20 sm:py-24"
      >
        <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-[.78fr_1.22fr] lg:items-center lg:gap-20 lg:px-10">
          <div>
            <p className="page-eyebrow">Simple by design</p>
            <h2 className="mt-4 text-3xl font-semibold tracking-[-.04em] text-ink sm:text-4xl">
              Start where you are. Keep adjusting as you go.
            </h2>
            <p className="mt-4 max-w-lg text-sm leading-7 text-muted sm:text-base">
              You do not need a perfect timetable or every note ready. Begin
              with one course, then add detail when it is useful.
            </p>
            <Link
              href="/signup"
              className="mt-6 inline-flex min-h-11 items-center gap-2 rounded-lg font-semibold text-brand transition-colors hover:text-brand-dark focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand"
            >
              Create your free account{" "}
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
          <div className="relative">
            <div
              aria-hidden="true"
              className="absolute bottom-8 left-[2.125rem] top-8 hidden w-px bg-brand/15 sm:block"
            />
            <ol className="relative space-y-3">
              {steps.map((step) => (
                <li
                  key={step.number}
                  className="relative flex gap-4 rounded-2xl border border-black/[.06] bg-white p-5 shadow-sm transition-shadow hover:shadow-soft sm:gap-5 sm:p-6"
                >
                  <span className="relative z-10 grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-brand-soft text-sm font-bold text-brand">
                    {step.number}
                  </span>
                  <div className="pt-0.5">
                    <h3 className="text-sm font-semibold text-ink">
                      {step.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-6 text-muted">
                      {step.description}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section id="faq" className="scroll-mt-24 bg-white py-20 sm:py-24">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 sm:px-8 lg:grid-cols-[.7fr_1.3fr] lg:gap-20 lg:px-10">
          <div>
            <p className="page-eyebrow">Good to know</p>
            <h2 className="mt-4 text-3xl font-semibold tracking-[-.04em] text-ink sm:text-4xl">
              A few useful answers.
            </h2>
            <p className="mt-4 max-w-sm text-sm leading-6 text-muted">
              Clear expectations make for a better start.
            </p>
          </div>
          <div className="divide-y divide-black/10 border-y border-black/10">
            {faq.map((item) => (
              <details key={item.question} className="group py-5">
                <summary className="flex min-h-10 cursor-pointer list-none items-center justify-between gap-5 text-sm font-semibold text-ink marker:hidden focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand">
                  {item.question}
                  <span
                    className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-paper text-lg font-normal text-brand transition-transform group-open:rotate-45"
                    aria-hidden="true"
                  >
                    +
                  </span>
                </summary>
                <p className="max-w-2xl pt-2 pr-10 text-sm leading-6 text-muted">
                  {item.answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white px-5 pb-16 sm:px-8 sm:pb-20 lg:px-10">
        <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[28px] bg-[#173d36] px-6 py-12 text-white shadow-lift sm:rounded-[32px] sm:px-12 sm:py-16 lg:px-16">
          <div
            aria-hidden="true"
            className="absolute -right-16 -top-28 h-80 w-80 rounded-full border border-white/10"
          />
          <div
            aria-hidden="true"
            className="absolute -right-1 -top-16 h-56 w-56 rounded-full border border-white/10"
          />
          <div className="relative max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[.16em] text-[#b5e0d1]">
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
              className="mt-7 inline-flex min-h-12 items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-semibold text-[#173d36] transition-colors hover:bg-[#e7f1ed] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              Get started for free <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      <footer className="border-t border-black/5 bg-white">
        <div className="mx-auto flex max-w-7xl flex-col gap-5 px-5 py-8 sm:flex-row sm:items-center sm:justify-between sm:px-8 lg:px-10">
          <Logo />
          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap gap-x-5 gap-y-2 text-sm text-muted"
          >
            <Link className="transition-colors hover:text-ink" href="/pricing">
              Pricing
            </Link>
            <Link className="transition-colors hover:text-ink" href="/privacy">
              Privacy
            </Link>
            <Link className="transition-colors hover:text-ink" href="/terms">
              Terms
            </Link>
            <Link className="transition-colors hover:text-ink" href="/login">
              Log in
            </Link>
          </nav>
          <span className="text-xs text-muted">Made for focused learning.</span>
        </div>
      </footer>
    </main>
  );
}
