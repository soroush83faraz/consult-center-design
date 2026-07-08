"use client";

import { motion } from "framer-motion";
import { toFa } from "@/lib/utils";

export interface BarDatum {
  label: string;
  value: number;
}

export function BarChart({
  data,
  color = "#2C5545",
  height = 180,
  unit,
  highlightIndex,
}: {
  data: BarDatum[];
  color?: string;
  height?: number;
  unit?: string;
  highlightIndex?: number;
}) {
  const max = Math.max(...data.map((d) => d.value)) * 1.1 || 1;

  return (
    <div>
      <div
        className="flex items-end justify-between gap-1.5 sm:gap-2.5"
        style={{ height }}
      >
        {data.map((d, i) => {
          const h = (d.value / max) * 100;
          const dim = highlightIndex !== undefined && i !== highlightIndex;
          return (
            <div
              key={d.label}
              className="group flex h-full min-w-0 flex-1 flex-col items-center justify-end gap-1.5"
            >
              <span className="tnum text-[0.6rem] font-semibold text-ink-soft opacity-0 transition-opacity group-hover:opacity-100">
                {toFa(d.value)}
              </span>
              <motion.div
                className="w-full max-w-[2.2rem] rounded-t-lg"
                style={{ backgroundColor: color, opacity: dim ? 0.4 : 1 }}
                initial={{ height: 0 }}
                whileInView={{ height: `${h}%` }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.7,
                  delay: i * 0.05,
                  ease: [0.22, 1, 0.36, 1],
                }}
              />
            </div>
          );
        })}
      </div>
      <div className="mt-2 flex justify-between gap-1.5 sm:gap-2.5">
        {data.map((d, i) => (
          <span
            key={d.label}
            className="flex-1 truncate text-center text-[0.6rem] text-ink-muted"
          >
            {d.label}
          </span>
        ))}
      </div>
      {unit && (
        <p className="mt-1 text-center text-2xs text-ink-faint">{unit}</p>
      )}
    </div>
  );
}
