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
    blue: "border-blue-100 bg-blue-50/80 text-blue-700",
    green: "border-sky-100 bg-sky-50/80 text-sky-700",
    amber: "border-indigo-100 bg-indigo-50/80 text-indigo-700",
    violet: "border-[#dce3ff] bg-[#f3f5ff] text-[#4b57c8]",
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
