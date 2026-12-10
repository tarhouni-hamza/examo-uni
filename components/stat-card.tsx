import type { LucideIcon } from "lucide-react";
export function StatCard({
  label,
  value,
  detail,
  Icon,
}: {
  label: string;
  value: string;
  detail: string;
  Icon: LucideIcon;
}) {
  return (
    <div className="app-card group p-5 transition-shadow duration-200 hover:shadow-md sm:p-6">
      <div className="mb-4 flex items-center justify-between">
        <span className="text-sm font-medium text-muted">{label}</span>
        <span className="grid h-10 w-10 place-items-center rounded-xl bg-brand-soft text-brand transition-transform group-hover:scale-105">
          <Icon size={18} aria-hidden="true" />
        </span>
      </div>
      <div className="text-3xl font-semibold tabular-nums tracking-tight text-ink">
        {value}
      </div>
      <p className="mt-1.5 text-xs leading-5 text-muted">{detail}</p>
    </div>
  );
}
