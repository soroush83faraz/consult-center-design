"use client";

import { motion } from "framer-motion";
import { toFa } from "@/lib/utils";

export interface DonutSegment {
  label: string;
  value: number;
  color: string;
}

export function Donut({
  data,
  size = 172,
  stroke = 24,
  centerValue,
  centerLabel,
}: {
  data: DonutSegment[];
  size?: number;
  stroke?: number;
  centerValue?: string;
  centerLabel?: string;
}) {
  const total = data.reduce((s, d) => s + d.value, 0) || 1;
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  let cumulative = 0;

  const segments = data.map((d) => {
    const frac = d.value / total;
    const dash = frac * c;
    const offset = -cumulative * c;
    cumulative += frac;
    return { ...d, dash, offset };
  });

  return (
    <div
      className="relative mx-auto"
      style={{ width: size, height: size }}
    >
      <svg width={size} height={size} className="-rotate-90">
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke="#EEF1EB"
          strokeWidth={stroke}
        />
        {segments.map((s, i) => (
          <motion.circle
            key={s.label}
            cx={size / 2}
            cy={size / 2}
            r={r}
            fill="none"
            stroke={s.color}
            strokeWidth={stroke}
            strokeDasharray={`${s.dash} ${c - s.dash}`}
            strokeDashoffset={s.offset}
            strokeLinecap="butt"
            initial={{ opacity: 0, scale: 0.94 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{
              duration: 0.5,
              delay: 0.15 + i * 0.12,
              ease: [0.22, 1, 0.36, 1],
            }}
            style={{ transformOrigin: "center" }}
          />
        ))}
      </svg>
      {(centerValue || centerLabel) && (
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          {centerValue && (
            <span className="tnum font-display text-3xl font-semibold text-ink">
              {toFa(centerValue)}
            </span>
          )}
          {centerLabel && (
            <span className="mt-0.5 text-2xs text-ink-muted">{centerLabel}</span>
          )}
        </div>
      )}
    </div>
  );
}

/** Legend rows with values and percentages — pairs with the Donut. */
export function DonutLegend({ data }: { data: DonutSegment[] }) {
  const total = data.reduce((s, d) => s + d.value, 0) || 1;
  return (
    <ul className="flex flex-col gap-2.5">
      {data.map((d) => (
        <li key={d.label} className="flex items-center gap-2.5">
          <span
            className="h-2.5 w-2.5 shrink-0 rounded-[3px]"
            style={{ backgroundColor: d.color }}
          />
          <span className="flex-1 truncate text-xs text-ink-soft">{d.label}</span>
          <span className="tnum text-xs font-semibold text-ink">
            {toFa(d.value)}
          </span>
          <span className="tnum w-10 text-left text-2xs text-ink-muted">
            {toFa(Math.round((d.value / total) * 100))}٪
          </span>
        </li>
      ))}
    </ul>
  );
}
