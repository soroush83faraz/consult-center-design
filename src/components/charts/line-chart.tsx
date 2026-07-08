"use client";

import { motion } from "framer-motion";
import { useId } from "react";
import { toFa } from "@/lib/utils";

export interface LineSeries {
  name: string;
  color: string;
  data: number[];
}

const W = 320;
const H = 150;
const PAD = { top: 16, right: 10, bottom: 10, left: 10 };

export function LineChart({
  labels,
  series,
  domain,
  height = 170,
  ticks = 3,
}: {
  labels: string[];
  series: LineSeries[];
  domain?: [number, number];
  height?: number;
  ticks?: number;
}) {
  const uid = useId().replace(/:/g, "");
  const all = series.flatMap((s) => s.data);
  const rawMin = domain ? domain[0] : Math.min(...all);
  const rawMax = domain ? domain[1] : Math.max(...all);
  const min = domain ? rawMin : Math.max(0, rawMin - (rawMax - rawMin) * 0.2);
  const max = domain ? rawMax : rawMax + (rawMax - rawMin) * 0.15;
  const span = max - min || 1;
  const n = labels.length;
  const plotW = W - PAD.left - PAD.right;
  const plotH = H - PAD.top - PAD.bottom;

  // index 0 on the right (RTL time axis)
  const x = (i: number) => PAD.left + plotW * (1 - i / (n - 1 || 1));
  const y = (v: number) => PAD.top + (1 - (v - min) / span) * plotH;

  const gridLines = Array.from({ length: ticks + 1 }, (_, i) => {
    const val = min + (span * i) / ticks;
    return { y: y(val), val: Math.round(val) };
  });

  // Round dots as HTML overlay so non-uniform SVG scaling can't distort them.
  const dots = series.flatMap((s) =>
    s.data.map((v, i) => ({
      left: (x(i) / W) * 100,
      top: (y(v) / H) * 100,
      color: s.color,
      key: `${s.name}-${i}`,
    })),
  );

  return (
    <div>
      <div className="relative w-full" style={{ height }}>
        <svg
          viewBox={`0 0 ${W} ${H}`}
          preserveAspectRatio="none"
          className="h-full w-full overflow-visible"
        >
          {/* gridlines */}
          {gridLines.map((g, i) => (
            <line
              key={i}
              x1={PAD.left}
              x2={W - PAD.right}
              y1={g.y}
              y2={g.y}
              stroke="#E7EBE3"
              strokeWidth={1}
              vectorEffect="non-scaling-stroke"
            />
          ))}

          {series.map((s, si) => {
            const pts = s.data.map((v, i) => [x(i), y(v)] as const);
            const line = pts
              .map((p, i) => `${i === 0 ? "M" : "L"}${p[0]},${p[1]}`)
              .join(" ");
            const areaPath = `${line} L${x(n - 1)},${H - PAD.bottom} L${x(0)},${H - PAD.bottom} Z`;
            return (
              <g key={s.name}>
                <defs>
                  <linearGradient id={`la-${uid}-${si}`} x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor={s.color} stopOpacity="0.16" />
                    <stop offset="100%" stopColor={s.color} stopOpacity="0" />
                  </linearGradient>
                </defs>
                {si === 0 && (
                  <motion.path
                    d={areaPath}
                    fill={`url(#la-${uid}-${si})`}
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, delay: 0.4 }}
                  />
                )}
                <motion.path
                  d={line}
                  fill="none"
                  stroke={s.color}
                  strokeWidth={2.25}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  vectorEffect="non-scaling-stroke"
                  initial={{ pathLength: 0 }}
                  whileInView={{ pathLength: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1], delay: si * 0.15 }}
                />
              </g>
            );
          })}
        </svg>

        {/* round point dots as HTML overlay */}
        <div className="pointer-events-none absolute inset-0">
          {dots.map((d, i) => (
            <motion.span
              key={d.key}
              className="absolute h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 bg-surface"
              style={{ left: `${d.left}%`, top: `${d.top}%`, borderColor: d.color }}
              initial={{ scale: 0, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: 0.55 + (i % 8) * 0.05 }}
            />
          ))}
        </div>

        {/* y tick labels (right/start side) */}
        <div className="pointer-events-none absolute inset-0">
          {gridLines.map((g, i) => (
            <span
              key={i}
              className="tnum absolute right-0 -translate-y-1/2 text-[0.6rem] text-ink-faint"
              style={{ top: `${(g.y / H) * 100}%` }}
            >
              {toFa(g.val)}
            </span>
          ))}
        </div>
      </div>

      {/* x labels (RTL: first on the right) */}
      <div className="mt-2 flex justify-between px-1 text-[0.6rem] text-ink-muted">
        {labels.map((l, i) => (
          <span key={i} className="text-center">
            {l}
          </span>
        ))}
      </div>
    </div>
  );
}
