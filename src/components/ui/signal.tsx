"use client";

import { motion } from "framer-motion";
import { cn, toFa, clamp } from "@/lib/utils";
import { SIGNAL_META, RISK } from "@/lib/constants";
import type { ClinicalSignals, RiskLevel } from "@/lib/types";

/**
 * «نمای بالینی» — the signature clinical-signal component.
 * Progress is never one vague rating: mood / engagement / progress are read
 * as percent tracks, and risk as a three-step gauge in its own colour.
 */

const RISK_STEP: Record<RiskLevel, number> = { low: 1, medium: 2, high: 3 };
const RISK_HEX: Record<RiskLevel, string> = {
  low: "#3F7256",
  medium: "#B07E33",
  high: "#A6514A",
};

export function wellbeingIndex(s: ClinicalSignals): number {
  return Math.round(0.35 * s.mood + 0.25 * s.engagement + 0.4 * s.progress);
}

type Track = { key: "mood" | "engagement" | "progress"; value: number };

export function SignalBars({
  signals,
  size = "md",
  showValues = true,
  className,
}: {
  signals: ClinicalSignals;
  size?: "sm" | "md";
  showValues?: boolean;
  className?: string;
}) {
  const tracks: Track[] = [
    { key: "mood", value: signals.mood },
    { key: "engagement", value: signals.engagement },
    { key: "progress", value: signals.progress },
  ];
  const labelW = size === "sm" ? "w-9" : "w-11";
  const barH = size === "sm" ? "h-1.5" : "h-2";
  const rowGap = size === "sm" ? "gap-1.5" : "gap-2";

  return (
    <div className={cn("flex flex-col", rowGap, className)}>
      {tracks.map((t, i) => {
        const meta = SIGNAL_META[t.key];
        return (
          <div key={t.key} className="flex items-center gap-2">
            <span
              className={cn(
                "shrink-0 text-2xs font-medium text-ink-muted",
                labelW,
              )}
            >
              {meta.label}
            </span>
            <div
              className={cn(
                "relative flex-1 overflow-hidden rounded-full bg-surface-2",
                barH,
              )}
            >
              <motion.span
                className="absolute inset-y-0 right-0 rounded-full"
                style={{ backgroundColor: meta.hex }}
                initial={{ width: 0 }}
                whileInView={{ width: `${clamp(t.value)}%` }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.8,
                  delay: 0.08 * i,
                  ease: [0.22, 1, 0.36, 1],
                }}
              />
            </div>
            {showValues && (
              <span className="tnum w-8 shrink-0 text-left text-2xs font-semibold text-ink-soft">
                {toFa(t.value)}
              </span>
            )}
          </div>
        );
      })}

      {/* ریسک — three-step gauge */}
      <div className="flex items-center gap-2 pt-0.5">
        <span
          className={cn("shrink-0 text-2xs font-medium text-ink-muted", labelW)}
        >
          {SIGNAL_META.risk.label}
        </span>
        <div className="flex flex-1 gap-1">
          {[1, 2, 3].map((step) => {
            const active = step <= RISK_STEP[signals.risk];
            return (
              <span
                key={step}
                className={cn("h-2 flex-1 rounded-full", barH)}
                style={{
                  backgroundColor: active ? RISK_HEX[signals.risk] : undefined,
                }}
              >
                {!active && (
                  <span className="block h-full w-full rounded-full bg-surface-2" />
                )}
              </span>
            );
          })}
        </div>
        <span
          className={cn(
            "w-8 shrink-0 text-left text-2xs font-semibold",
            RISK[signals.risk].text,
          )}
        >
          {RISK[signals.risk].short}
        </span>
      </div>
    </div>
  );
}

/** Compact recognizable glyph — four vertical bars, for dense rows. */
export function SignalGlyph({ signals }: { signals: ClinicalSignals }) {
  const bars = [
    { h: signals.mood, hex: SIGNAL_META.mood.hex },
    { h: signals.engagement, hex: SIGNAL_META.engagement.hex },
    { h: signals.progress, hex: SIGNAL_META.progress.hex },
    { h: RISK_STEP[signals.risk] * 33, hex: RISK_HEX[signals.risk] },
  ];
  return (
    <span
      className="inline-flex h-6 items-end gap-[3px]"
      title="نمای بالینی"
      aria-hidden
    >
      {bars.map((b, i) => (
        <span
          key={i}
          className="w-1 rounded-full bg-surface-2"
          style={{ height: "100%" }}
        >
          <span
            className="block w-full rounded-full"
            style={{
              height: `${clamp(b.h, 12, 100)}%`,
              backgroundColor: b.hex,
              marginTop: `${100 - clamp(b.h, 12, 100)}%`,
            }}
          />
        </span>
      ))}
    </span>
  );
}

/** Circular well-being index ring, coloured by risk — profile hero moment. */
export function WellbeingRing({
  signals,
  size = 132,
}: {
  signals: ClinicalSignals;
  size?: number;
}) {
  const idx = wellbeingIndex(signals);
  const stroke = 10;
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  const dash = (clamp(idx) / 100) * c;
  const color = RISK_HEX[signals.risk];

  return (
    <div
      className="relative inline-flex items-center justify-center"
      style={{ width: size, height: size }}
    >
      <svg width={size} height={size} className="-rotate-90">
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke="#E7EBE3"
          strokeWidth={stroke}
        />
        <motion.circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke={color}
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={c}
          initial={{ strokeDashoffset: c }}
          animate={{ strokeDashoffset: c - dash }}
          transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="font-display text-4xl leading-none text-ink">
          {toFa(idx)}
        </span>
        <span className="mt-1 text-2xs font-medium text-ink-muted">
          شاخص بهبودی
        </span>
      </div>
    </div>
  );
}
