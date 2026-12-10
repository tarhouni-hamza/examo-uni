import type { LucideIcon } from "lucide-react";
export function StatCard({
  label,
  value,
  detail,
  Icon,
  tone,
}: {
  label: string;
  value: string;
  detail: string;
  Icon: LucideIcon;
  tone: "blue" | "green" | "amber" | "violet";
}) {
  const tones = {
    blue: "border-sky-100 bg-sky-50/80 text-sky-700",
    green: "border-emerald-100 bg-emerald-50/80 text-emerald-700",
    amber: "border-amber-100 bg-amber-50/80 text-amber-700",
    violet: "border-violet-100 bg-violet-50/80 text-violet-700",
  };
  return (
    <div
      className={`group rounded-2xl border p-5 shadow-[0_8px_28px_rgba(20,40,80,.04)] transition duration-200 hover:-translate-y-0.5 hover:shadow-md sm:p-6 ${tones[tone]}`}
    >
      <div className="mb-4 flex items-center justify-between">
        <span className="text-sm font-medium text-ink/70">{label}</span>
        <span className="grid h-10 w-10 place-items-center rounded-xl bg-white/80 text-current shadow-sm transition-transform group-hover:scale-105">
          <Icon size={18} aria-hidden="true" />
        </span>
      </div>
      <div className="text-3xl font-semibold tabular-nums tracking-tight text-ink sm:text-4xl">
        {value}
      </div>
      <p className="mt-2 text-xs leading-5 text-ink/60">{detail}</p>
    </div>
  );
}
