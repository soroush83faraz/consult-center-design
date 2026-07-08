"use client";

import { motion } from "framer-motion";
import { cn, toFa, pct } from "@/lib/utils";

/** Horizontal capacity/progress meter used for workload and rates. */
export function Meter({
  value,
  max = 100,
  color = "#2C5545",
  label,
  caption,
  showFraction = false,
  className,
}: {
  value: number;
  max?: number;
  color?: string;
  label?: string;
  caption?: string;
  showFraction?: boolean;
  className?: string;
}) {
  const percent = pct(value, max);
  return (
    <div className={cn("w-full", className)}>
      {(label || caption) && (
        <div className="mb-1.5 flex items-baseline justify-between gap-2">
          {label && <span className="text-xs text-ink-soft">{label}</span>}
          {caption && (
            <span className="tnum text-2xs font-medium text-ink-muted">
              {caption}
            </span>
          )}
        </div>
      )}
      <div className="relative h-2 w-full overflow-hidden rounded-full bg-surface-2">
        <motion.span
          className="absolute inset-y-0 right-0 rounded-full"
          style={{ backgroundColor: color }}
          initial={{ width: 0 }}
          whileInView={{ width: `${percent}%` }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        />
      </div>
      {showFraction && (
        <div className="tnum mt-1 text-left text-2xs text-ink-muted">
          {toFa(value)} از {toFa(max)}
        </div>
      )}
    </div>
  );
}
