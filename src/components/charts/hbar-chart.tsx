"use client";

import { motion } from "framer-motion";
import { toFa } from "@/lib/utils";

export interface HBarDatum {
  label: string;
  value: number;
}

export function HBarChart({
  data,
  color = "#2C5545",
  unit,
}: {
  data: HBarDatum[];
  color?: string;
  unit?: string;
}) {
  const max = Math.max(...data.map((d) => d.value)) || 1;
  return (
    <ul className="flex flex-col gap-3">
      {data.map((d, i) => (
        <li key={d.label} className="flex items-center gap-3">
          <span className="w-24 shrink-0 truncate text-xs text-ink-soft sm:w-28">
            {d.label}
          </span>
          <div className="relative h-6 flex-1 overflow-hidden rounded-lg bg-surface-2">
            <motion.div
              className="absolute inset-y-0 right-0 rounded-lg"
              style={{ backgroundColor: color }}
              initial={{ width: 0 }}
              whileInView={{ width: `${(d.value / max) * 100}%` }}
              viewport={{ once: true }}
              transition={{
                duration: 0.75,
                delay: i * 0.06,
                ease: [0.22, 1, 0.36, 1],
              }}
            />
          </div>
          <span className="tnum w-10 shrink-0 text-left text-xs font-semibold text-ink">
            {toFa(d.value)}
            {unit ? <span className="text-ink-muted"> {unit}</span> : null}
          </span>
        </li>
      ))}
    </ul>
  );
}
