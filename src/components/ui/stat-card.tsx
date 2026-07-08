"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, ArrowDownRight, type LucideIcon } from "lucide-react";
import { cn, toFa } from "@/lib/utils";
import { AnimatedNumber } from "./animated-number";
import { Sparkline } from "@/components/charts/sparkline";

type Tone = "brand" | "positive" | "caution" | "danger" | "info";

const toneMap: Record<Tone, { tile: string; icon: string; spark: string }> = {
  brand: { tile: "bg-brand-50", icon: "text-brand-600", spark: "#2C5545" },
  positive: {
    tile: "bg-status-completed-bg",
    icon: "text-status-completed",
    spark: "#3F7256",
  },
  caution: {
    tile: "bg-status-noshow-bg",
    icon: "text-status-noshow",
    spark: "#B07E33",
  },
  danger: { tile: "bg-risk-high-bg", icon: "text-risk-high", spark: "#A6514A" },
  info: {
    tile: "bg-status-scheduled-bg",
    icon: "text-status-scheduled",
    spark: "#4C6F7C",
  },
};

export interface StatCardProps {
  label: string;
  value: number;
  unit?: string;
  icon: LucideIcon;
  tone?: Tone;
  caption?: string;
  trend?: { value: string; dir: "up" | "down"; good: boolean };
  spark?: number[];
  href?: string;
}

export function StatCard({
  label,
  value,
  unit,
  icon: Icon,
  tone = "brand",
  caption,
  trend,
  spark,
  href,
}: StatCardProps) {
  const t = toneMap[tone];

  const body = (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: 12 },
        show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] } },
      }}
      whileHover={{ y: -3 }}
      className={cn(
        "group relative flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-surface p-5 shadow-card transition-shadow duration-300 hover:shadow-raised",
      )}
    >
      <div className="flex items-start justify-between">
        <span
          className={cn(
            "inline-flex h-10 w-10 items-center justify-center rounded-xl",
            t.tile,
          )}
        >
          <Icon className={cn("h-5 w-5", t.icon)} strokeWidth={1.9} />
        </span>
        {trend && (
          <span
            className={cn(
              "inline-flex items-center gap-0.5 rounded-lg px-1.5 py-1 text-2xs font-semibold",
              trend.good
                ? "bg-status-completed-bg text-status-completed"
                : "bg-risk-high-bg text-risk-high",
            )}
          >
            {trend.dir === "up" ? (
              <ArrowUpRight className="h-3 w-3" strokeWidth={2.5} />
            ) : (
              <ArrowDownRight className="h-3 w-3" strokeWidth={2.5} />
            )}
            {toFa(trend.value)}
          </span>
        )}
      </div>

      <div className="mt-4 flex items-baseline gap-1.5">
        <AnimatedNumber
          value={value}
          className="tnum font-display text-[2.4rem] font-semibold leading-none text-ink"
        />
        {unit && <span className="text-sm text-ink-muted">{unit}</span>}
      </div>

      <p className="mt-1 text-sm font-medium text-ink-soft">{label}</p>
      {caption && <p className="mt-0.5 text-2xs text-ink-muted">{caption}</p>}

      {spark && (
        <div className="pointer-events-none mt-3 h-9 opacity-80">
          <Sparkline data={spark} color={t.spark} height={36} />
        </div>
      )}
    </motion.div>
  );

  return href ? (
    <Link href={href} className="block h-full focus:outline-none">
      {body}
    </Link>
  ) : (
    body
  );
}
