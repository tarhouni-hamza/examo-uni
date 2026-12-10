import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Brain,
  CalendarDays,
  ChartNoAxesCombined,
  Check,
  Clock3,
  GraduationCap,
  Layers3,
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

const previewDays = [
  { label: "M", height: 34 },
  { label: "T", height: 68 },
  { label: "W", height: 46 },
  { label: "T", height: 82 },
  { label: "F", height: 54 },
  { label: "S", height: 25 },
  { label: "S", height: 42 },
];

const previewTasks = [
  { subject: "Biology", task: "Review cell structure", time: "25 min" },
  { subject: "Statistics", task: "Practice probability", time: "30 min" },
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

function ProductPreview() {
  return (
    <div className="relative mx-auto w-full max-w-[600px] lg:ml-auto">
      <div
        aria-hidden="true"
        className="absolute -inset-8 rounded-[40px] bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-brand/15 via-brand-soft/40 to-transparent blur-2xl"
      />
      <div className="relative overflow-hidden rounded-[26px] border border-black/[.07] bg-white p-3 shadow-lift sm:rounded-[30px] sm:p-4">
        <div className="flex items-center justify-between border-b border-black/5 px-2 pb-3 sm:px-3">
          <div className="flex items-center gap-2.5">
            <span className="grid h-8 w-8 place-items-center rounded-xl bg-brand-soft text-brand">
              <Layers3 size={16} aria-hidden="true" />
            </span>
            <div>
              <p className="text-xs font-semibold text-ink">Your workspace</p>
              <p className="mt-0.5 text-[11px] text-muted">Study overview</p>
            </div>
          </div>
          <span className="rounded-full bg-paper px-2.5 py-1 text-[10px] font-medium text-muted">
            Illustration
          </span>
        </div>

        <div className="p-2 pt-4 sm:p-3 sm:pt-5">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="text-xs text-muted">A steady week starts here</p>
              <h2 className="mt-1 text-xl font-semibold tracking-tight text-ink sm:text-2xl">
                Your study, in focus.
              </h2>
            </div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-soft px-3 py-1.5 text-[11px] font-semibold text-brand-dark">
              <Sparkles size={13} aria-hidden="true" /> Your own data
            </span>
          </div>

          <div className="mt-5 grid gap-3 sm:grid-cols-[1.2fr_.8fr]">
            <section className="rounded-2xl border border-black/5 bg-paper p-4">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-xs font-semibold text-ink">
                    Study activity
                  </h3>
                  <p className="mt-1 text-[11px] text-muted">
                    A sample weekly view
                  </p>
                </div>
                <Clock3 size={16} className="text-brand" aria-hidden="true" />
              </div>
              <div
                className="mt-4 flex h-24 items-end justify-between gap-2"
                aria-hidden="true"
              >
                {previewDays.map((day, index) => (
                  <div
                    key={`${day.label}-${index}`}
                    className="flex h-full flex-1 flex-col items-center justify-end gap-2"
                  >
                    <div className="flex h-full w-full items-end justify-center rounded-md bg-brand-soft/70 p-1">
                      <div
                        className="w-full max-w-5 rounded-sm bg-brand/80"
                        style={{ height: `${day.height}%` }}
                      />
                    </div>
                    <span className="text-[10px] font-medium text-muted">
                      {day.label}
                    </span>
                  </div>
                ))}
              </div>
            </section>

            <section className="flex flex-col justify-between rounded-2xl bg-[#173d36] p-4 text-white">
              <div>
                <span className="grid h-9 w-9 place-items-center rounded-xl bg-white/10 text-[#c4eadb]">
                  <BookOpen size={17} aria-hidden="true" />
                </span>
                <p className="mt-4 text-[11px] font-medium text-white/65">
                  A useful next step
                </p>
                <h3 className="mt-1 text-sm font-semibold leading-5">
                  Add one course. Build from there.
                </h3>
              </div>
              <div className="mt-5 flex items-center gap-2 text-[11px] font-semibold text-[#c4eadb]">
                <span className="grid h-5 w-5 place-items-center rounded-full bg-white/10">
                  <Check size={12} aria-hidden="true" />
                </span>
                Start with what you have
              </div>
            </section>
          </div>

          <section className="mt-3 rounded-2xl border border-black/5 p-4">
            <div className="flex items-center justify-between gap-2">
              <div>
                <h3 className="text-xs font-semibold text-ink">
                  Example study tasks
                </h3>
                <p className="mt-1 text-[11px] text-muted">
                  Sample content · replace with yours
                </p>
              </div>
              <span className="text-[11px] font-medium text-muted">
                This week
              </span>
            </div>
            <div className="mt-3 space-y-2">
              {previewTasks.map((task) => (
                <div
                  key={task.task}
                  className="flex items-center gap-3 rounded-xl bg-paper px-3 py-2.5"
                >
                  <span className="grid h-7 w-7 shrink-0 place-items-center rounded-lg bg-white text-brand shadow-sm">
                    <Check size={14} aria-hidden="true" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-xs font-semibold text-ink">
                      {task.task}
                    </p>
                    <p className="mt-0.5 truncate text-[10px] text-muted">
                      {task.subject}
                    </p>
                  </div>
                  <span className="shrink-0 text-[10px] font-medium text-muted">
                    {task.time}
                  </span>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
      <p className="relative mt-3 text-center text-xs text-muted">
        Example interface · your account starts with your own empty workspace
      </p>
    </div>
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
          className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_78%_24%,_rgba(31,111,99,.10),_transparent_38%)]"
        />
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 pb-16 pt-12 sm:px-8 sm:pb-24 sm:pt-16 lg:grid-cols-[.92fr_1.08fr] lg:gap-10 lg:px-10 lg:pb-28 lg:pt-20">
          <div className="relative z-10 max-w-2xl">
            <span className="page-eyebrow inline-flex items-center gap-2 rounded-full border border-brand/15 bg-white px-3.5 py-2 shadow-sm">
              <Sparkles size={14} aria-hidden="true" /> Made for university exam
              prep
            </span>
            <h1 className="mt-6 text-[42px] font-semibold leading-[1.06] tracking-[-.055em] text-ink sm:text-6xl lg:text-[66px]">
              Make your next exam feel{" "}
              <span className="text-brand">more manageable.</span>
            </h1>
            <p className="mt-6 max-w-xl text-base leading-7 text-muted sm:text-lg sm:leading-8">
              Bring your courses, revision plan, flashcards and progress into
              one calm study space. Start small and shape it around your real
              week.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link href="/signup" className="button-primary px-6">
                Create my study space{" "}
                <ArrowRight size={17} aria-hidden="true" />
              </Link>
              <a href="#how" className="button-secondary px-6">
                See how it works
              </a>
            </div>
            <div className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-xs font-medium text-muted">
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
          <ProductPreview />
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
