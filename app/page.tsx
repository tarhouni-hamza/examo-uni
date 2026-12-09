import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Brain,
  CalendarDays,
  ChartNoAxesCombined,
  Check,
  CirclePlay,
  Clock3,
  GraduationCap,
  Layers3,
  Sparkles,
} from "lucide-react";

const features = [
  {
    icon: CalendarDays,
    number: "01",
    title: "A plan you can actually follow",
    description:
      "Turn exam dates and busy weeks into small, realistic study sessions. Change the plan whenever life changes.",
  },
  {
    icon: Brain,
    number: "02",
    title: "Recall that sticks",
    description:
      "Practice with flashcards and questions instead of rereading the same pages. Bring difficult ideas back at the right time.",
  },
  {
    icon: Clock3,
    number: "03",
    title: "Practice with purpose",
    description:
      "Use focused question sets and timed sessions to build confidence before exam day.",
  },
  {
    icon: ChartNoAxesCombined,
    number: "04",
    title: "See your next best step",
    description:
      "Follow your consistency and topic progress, then spend your next session where it can help most.",
  },
];

const steps = [
  ["Add your subjects", "Start with your courses and exam dates."],
  ["Make a manageable plan", "Choose the time you can realistically study."],
  ["Practice and adjust", "Work through sessions and keep improving."],
];

export default function Home() {
  return (
    <main className="overflow-hidden bg-[#f7f8f5] text-ink">
      <header className="mx-auto flex max-w-7xl items-center justify-between px-5 py-5 sm:px-8 lg:px-10">
        <Link
          href="/"
          className="flex items-center gap-2.5"
          aria-label="Examo home"
        >
          <span className="grid h-10 w-10 place-items-center rounded-2xl bg-brand text-white shadow-sm">
            <GraduationCap size={22} strokeWidth={2.2} />
          </span>
          <span className="text-[21px] font-bold tracking-tight">
            examo<span className="text-brand">.</span>
          </span>
        </Link>
        <nav
          className="hidden items-center gap-8 text-sm font-medium text-muted md:flex"
          aria-label="Main navigation"
        >
          <a className="transition hover:text-ink" href="#features">
            What you can do
          </a>
          <a className="transition hover:text-ink" href="#how">
            How it works
          </a>
          <Link className="transition hover:text-ink" href="/pricing">
            Pricing
          </Link>
        </nav>
        <div className="flex items-center gap-2 sm:gap-4">
          <Link
            href="/login"
            className="hidden rounded-xl px-3 py-2.5 text-sm font-semibold text-ink transition hover:bg-white sm:inline-flex"
          >
            Log in
          </Link>
          <Link
            href="/signup"
            className="inline-flex items-center gap-2 rounded-xl bg-brand px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-brand-dark sm:px-5"
          >
            Start free <ArrowUpRight size={16} />
          </Link>
        </div>
      </header>

      <section className="mx-auto grid max-w-7xl items-center gap-12 px-5 pb-20 pt-8 sm:px-8 sm:pb-28 sm:pt-14 lg:grid-cols-[1fr_0.94fr] lg:gap-16 lg:px-10 lg:pb-32">
        <div className="relative z-10">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-brand/15 bg-white px-3.5 py-2 text-xs font-semibold text-brand-dark shadow-sm">
            <Sparkles size={14} /> A calmer way to prepare
          </div>
          <h1 className="max-w-2xl text-[42px] font-semibold leading-[1.08] tracking-[-0.045em] sm:text-6xl lg:text-[68px]">
            Your next exam,
            <br />
            <span className="text-brand">one clear step</span>
            <br />
            at a time.
          </h1>
          <p className="mt-6 max-w-xl text-base leading-7 text-muted sm:text-lg sm:leading-8">
            Keep your courses, revision plan and practice in one focused space.
            Know what to work on today, and make steady progress without the
            last-minute scramble.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <Link
              href="/signup"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-brand px-6 py-3 text-sm font-semibold text-white shadow-[0_8px_24px_rgba(40,124,112,.2)] transition hover:-translate-y-0.5 hover:bg-brand-dark"
            >
              Build my study plan <ArrowRight size={17} />
            </Link>
            <a
              href="#how"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-black/10 bg-white px-6 py-3 text-sm font-semibold text-ink transition hover:border-brand/30 hover:bg-[#fbfcfa]"
            >
              <CirclePlay size={17} className="text-brand" /> See how it works
            </a>
          </div>
          <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-medium text-muted">
            <span className="inline-flex items-center gap-1.5">
              <Check size={15} className="text-brand" /> Start with your own
              courses
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Check size={15} className="text-brand" /> Free to get started
            </span>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-[560px] lg:ml-auto">
          <div className="absolute -right-8 -top-10 h-48 w-48 rounded-full bg-[#dceee7] blur-3xl sm:-right-14 sm:h-64 sm:w-64" />
          <div className="absolute -bottom-10 -left-7 h-40 w-40 rounded-full bg-[#e8e6d9] blur-3xl" />
          <div className="relative rounded-[26px] border border-[#e6ebe6] bg-white p-4 shadow-[0_28px_90px_rgba(23,55,48,.13)] sm:rounded-[30px] sm:p-6">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[.16em] text-muted">
                  Your workspace
                </p>
                <h2 className="mt-1.5 text-xl font-semibold tracking-tight">
                  Today&apos;s study plan
                </h2>
                <p className="mt-1 text-xs text-muted">
                  A little progress adds up.
                </p>
              </div>
              <div className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-brand-soft text-brand">
                <Layers3 size={21} />
              </div>
            </div>

            <div className="mt-6 grid grid-cols-3 gap-2.5 sm:gap-3">
              {[
                ["03", "sessions"],
                ["75", "minutes"],
                ["02", "completed"],
              ].map(([value, label]) => (
                <div
                  key={label}
                  className="rounded-2xl bg-[#f6f8f5] px-3 py-3.5 sm:px-4"
                >
                  <div className="text-xl font-semibold tracking-tight sm:text-2xl">
                    {value}
                  </div>
                  <div className="mt-1 text-[10px] font-medium text-muted sm:text-xs">
                    {label}
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-5 rounded-2xl border border-[#edf0ec] p-4 sm:p-5">
              <div className="mb-2 flex items-center justify-between">
                <span className="text-sm font-semibold">Your focus</span>
                <span className="text-xs font-semibold text-brand">
                  2 of 3 done
                </span>
              </div>
              <div className="mb-3 h-1.5 overflow-hidden rounded-full bg-[#edf1ee]">
                <div className="h-full w-2/3 rounded-full bg-brand" />
              </div>
              {[
                ["Review cell biology", "25 min", true],
                ["Practice key concepts", "20 min", true],
                ["Recall difficult terms", "30 min", false],
              ].map(([title, duration, complete]) => (
                <div
                  key={String(title)}
                  className="flex items-center gap-3 border-t border-[#edf0ec] py-3 first:border-t-0"
                >
                  <span
                    className={`grid h-5 w-5 shrink-0 place-items-center rounded-full ${complete ? "bg-brand text-white" : "border border-[#cfd8d2] text-transparent"}`}
                  >
                    {complete ? (
                      <Check size={12} strokeWidth={3} />
                    ) : (
                      <span className="sr-only">Not completed</span>
                    )}
                  </span>
                  <span
                    className={`flex-1 text-xs font-medium sm:text-sm ${complete ? "text-muted line-through decoration-[#bdc9c3]" : "text-ink"}`}
                  >
                    {title}
                  </span>
                  <span className="text-[11px] text-muted">{duration}</span>
                </div>
              ))}
            </div>

            <div className="mt-3 flex items-center gap-3 rounded-2xl bg-[#edf5f1] p-3.5 sm:p-4">
              <div className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-white text-brand">
                <BookOpen size={17} />
              </div>
              <div className="min-w-0">
                <p className="text-xs font-semibold sm:text-sm">
                  Next up: active recall
                </p>
                <p className="mt-0.5 text-[11px] text-muted">
                  Review a topic you studied yesterday.
                </p>
              </div>
              <ArrowRight size={16} className="ml-auto shrink-0 text-brand" />
            </div>
            <div className="pointer-events-none absolute -left-5 top-24 hidden items-center gap-2 rounded-2xl border border-[#e8ede8] bg-white px-3.5 py-3 shadow-[0_12px_36px_rgba(23,55,48,.12)] sm:flex lg:-left-9">
              <span className="grid h-8 w-8 place-items-center rounded-xl bg-[#fff4dc] text-[#a87820]">
                <Sparkles size={16} />
              </span>
              <span>
                <span className="block text-[11px] font-semibold">
                  Small steps
                </span>
                <span className="mt-0.5 block text-[10px] text-muted">
                  Build momentum
                </span>
              </span>
            </div>
          </div>
          <p className="relative mt-4 text-center text-[11px] text-muted">
            A preview of your study space · Your plan is yours to shape
          </p>
        </div>
      </section>

      <section
        id="features"
        className="scroll-mt-8 border-y border-[#e9ece8] bg-white py-20 sm:py-24"
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-[.18em] text-brand">
                Less scattered. More prepared.
              </p>
              <h2 className="mt-4 text-3xl font-semibold tracking-[-.035em] sm:text-4xl">
                Everything you need to study with intention.
              </h2>
            </div>
            <p className="max-w-md text-sm leading-6 text-muted">
              A practical workspace for turning a large course into a steady
              routine—without pretending studying is always simple.
            </p>
          </div>
          <div className="mt-11 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {features.map((feature) => (
              <article
                key={feature.number}
                className="group rounded-2xl border border-[#e9ece8] bg-[#fbfcfa] p-5 transition duration-200 hover:-translate-y-1 hover:border-brand/25 hover:bg-white hover:shadow-soft sm:p-6"
              >
                <div className="flex items-center justify-between">
                  <span className="grid h-11 w-11 place-items-center rounded-2xl bg-brand-soft text-brand">
                    <feature.icon size={20} />
                  </span>
                  <span className="text-xs font-semibold tracking-widest text-[#a1aca6]">
                    {feature.number}
                  </span>
                </div>
                <h3 className="mt-6 font-semibold tracking-tight">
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
        className="scroll-mt-8 mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-24 lg:px-10"
      >
        <div className="grid gap-12 lg:grid-cols-[.8fr_1.2fr] lg:items-center lg:gap-20">
          <div>
            <p className="text-xs font-bold uppercase tracking-[.18em] text-brand">
              A simple place to begin
            </p>
            <h2 className="mt-4 text-3xl font-semibold tracking-[-.035em] sm:text-4xl">
              Start with what you have. Keep moving.
            </h2>
            <p className="mt-4 max-w-lg text-sm leading-7 text-muted sm:text-base">
              You don&apos;t need a perfect timetable or a full library of
              notes. Add your courses, decide what fits your week, and get
              started.
            </p>
            <Link
              href="/signup"
              className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-brand transition hover:text-brand-dark"
            >
              Create your free account <ArrowRight size={16} />
            </Link>
          </div>
          <div className="rounded-[26px] bg-[#eaf2ed] p-5 sm:rounded-[30px] sm:p-8">
            <div className="mb-5 flex items-center gap-3">
              <span className="grid h-10 w-10 place-items-center rounded-2xl bg-white text-brand">
                <GraduationCap size={21} />
              </span>
              <div>
                <p className="text-sm font-semibold">Your first week</p>
                <p className="mt-0.5 text-xs text-muted">
                  Keep it clear and manageable
                </p>
              </div>
            </div>
            <div className="space-y-2.5">
              {steps.map(([title, description], index) => (
                <div
                  key={title}
                  className="flex items-center gap-3 rounded-2xl bg-white p-4 sm:gap-4 sm:p-5"
                >
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-brand-soft text-xs font-bold text-brand">
                    0{index + 1}
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-semibold">{title}</p>
                    <p className="mt-1 text-xs leading-5 text-muted">
                      {description}
                    </p>
                  </div>
                  <Check size={17} className="shrink-0 text-brand" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="px-5 pb-16 sm:px-8 sm:pb-20 lg:px-10">
        <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[28px] bg-[#173d36] px-6 py-12 text-white sm:rounded-[32px] sm:px-12 sm:py-16 lg:px-16">
          <div className="absolute -right-12 -top-24 h-72 w-72 rounded-full border border-white/10" />
          <div className="absolute -right-2 -top-14 h-52 w-52 rounded-full border border-white/10" />
          <div className="relative max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[.18em] text-[#a9d8c8]">
              Make room for better study days
            </p>
            <h2 className="mt-4 text-3xl font-semibold tracking-[-.035em] sm:text-4xl">
              A clearer plan starts with one small step.
            </h2>
            <p className="mt-4 max-w-xl text-sm leading-7 text-white/70">
              Bring your courses together and make your next study session
              easier to begin.
            </p>
            <Link
              href="/signup"
              className="mt-7 inline-flex min-h-12 items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-semibold text-[#173d36] transition hover:bg-[#e7f1ed]"
            >
              Get started for free <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      <footer className="border-t border-[#e6eae5] bg-white">
        <div className="mx-auto flex max-w-7xl flex-col gap-5 px-5 py-8 text-sm text-muted sm:flex-row sm:items-center sm:justify-between sm:px-8 lg:px-10">
          <Link href="/" className="flex items-center gap-2 font-bold text-ink">
            <span className="grid h-8 w-8 place-items-center rounded-xl bg-brand text-white">
              <GraduationCap size={17} />
            </span>{" "}
            examo<span className="-ml-2 text-brand">.</span>
          </Link>
          <div className="flex flex-wrap gap-x-5 gap-y-2">
            <Link className="hover:text-ink" href="/pricing">
              Pricing
            </Link>
            <Link className="hover:text-ink" href="/privacy">
              Privacy
            </Link>
            <Link className="hover:text-ink" href="/terms">
              Terms
            </Link>
            <Link className="hover:text-ink" href="/login">
              Log in
            </Link>
          </div>
          <span className="text-xs">Made for focused learning.</span>
        </div>
      </footer>
    </main>
  );
}
