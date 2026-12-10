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
    <div className="rounded-2xl border border-black/5 bg-white p-5 shadow-soft">
      <div className="mb-4 flex items-center justify-between">
        <span className="text-sm text-muted">{label}</span>
        <span className="grid h-9 w-9 place-items-center rounded-xl bg-brand-soft text-brand">
          <Icon size={18} aria-hidden="true" />
        </span>
      </div>
      <div className="text-3xl font-semibold tracking-tight text-ink">
        {value}
      </div>
      <p className="mt-1 text-xs text-muted">{detail}</p>
    </div>
  );
}
