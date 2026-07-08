import { cn } from "@/lib/utils";

/** The base clinical panel used across every page. */
export function Panel({
  title,
  eyebrow,
  action,
  footer,
  children,
  className,
  contentClassName,
  as: Tag = "section",
}: {
  title?: React.ReactNode;
  eyebrow?: string;
  action?: React.ReactNode;
  footer?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
  contentClassName?: string;
  as?: "section" | "div" | "article";
}) {
  return (
    <Tag
      className={cn(
        "flex flex-col rounded-2xl border border-line bg-surface shadow-card",
        className,
      )}
    >
      {(title || action) && (
        <header className="flex items-center justify-between gap-3 px-5 pt-5">
          <div className="min-w-0">
            {eyebrow && <p className="eyebrow mb-1">{eyebrow}</p>}
            {title && (
              <h2 className="text-[0.95rem] font-semibold text-ink">{title}</h2>
            )}
          </div>
          {action && <div className="shrink-0">{action}</div>}
        </header>
      )}
      <div className={cn("flex-1 p-5", contentClassName)}>{children}</div>
      {footer && (
        <div className="border-t border-line px-5 py-3">{footer}</div>
      )}
    </Tag>
  );
}

/** A subtle stat/definition pair for detail panels. */
export function Field({
  label,
  children,
  className,
}: {
  label: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("min-w-0", className)}>
      <dt className="text-2xs font-medium uppercase tracking-wide text-ink-muted">
        {label}
      </dt>
      <dd className="mt-1 text-sm text-ink">{children}</dd>
    </div>
  );
}
