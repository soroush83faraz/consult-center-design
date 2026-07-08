import { Lightbulb } from "lucide-react";
import { cn } from "@/lib/utils";

export interface LegendItem {
  label: string;
  color: string;
}

export function ChartLegend({ items }: { items: LegendItem[] }) {
  return (
    <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5">
      {items.map((it) => (
        <span key={it.label} className="inline-flex items-center gap-1.5 text-2xs text-ink-soft">
          <span
            className="h-2.5 w-2.5 rounded-[3px]"
            style={{ backgroundColor: it.color }}
          />
          {it.label}
        </span>
      ))}
    </div>
  );
}

export function ChartCard({
  title,
  eyebrow,
  legend,
  insight,
  action,
  children,
  className,
}: {
  title: string;
  eyebrow?: string;
  legend?: LegendItem[];
  insight?: string;
  action?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <section
      className={cn(
        "flex flex-col rounded-2xl border border-line bg-surface p-5 shadow-card",
        className,
      )}
    >
      <header className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          {eyebrow && <p className="eyebrow mb-1">{eyebrow}</p>}
          <h2 className="text-[0.95rem] font-semibold text-ink">{title}</h2>
        </div>
        {action}
      </header>

      {legend && (
        <div className="mt-3">
          <ChartLegend items={legend} />
        </div>
      )}

      <div className="mt-4 flex-1">{children}</div>

      {insight && (
        <div className="mt-4 flex items-start gap-2 rounded-xl bg-brand-50/70 px-3 py-2.5">
          <Lightbulb className="mt-0.5 h-4 w-4 shrink-0 text-brand-500" strokeWidth={1.9} />
          <p className="text-xs leading-relaxed text-brand-800">{insight}</p>
        </div>
      )}
    </section>
  );
}
