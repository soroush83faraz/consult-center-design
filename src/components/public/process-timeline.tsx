"use client";

import { motion, useReducedMotion } from "framer-motion";
import { toFa } from "@/lib/utils";

export interface ProcessStep {
  title: string;
  description: string;
}

/** A calm 4-step timeline. Numbering is meaningful here — the steps are an
 *  ordered sequence the visitor moves through. */
export function ProcessTimeline({ steps }: { steps: ProcessStep[] }) {
  const reduce = useReducedMotion();
  return (
    <ol className="relative grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
      {/* connector line (desktop) */}
      <span className="absolute inset-x-6 top-7 hidden h-px bg-line-strong lg:block" />
      {steps.map((s, i) => (
        <motion.li
          key={i}
          {...(reduce
            ? { animate: { opacity: 1, y: 0 }, transition: { duration: 0 } }
            : {
                initial: { opacity: 0, y: 16 },
                whileInView: { opacity: 1, y: 0 },
                viewport: { once: true, margin: "-60px" },
                transition: { duration: 0.5, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] as const },
              })}
          className="relative flex flex-col items-center text-center"
        >
          <span className="relative z-10 inline-flex h-14 w-14 items-center justify-center rounded-full border border-brand-100 bg-brand-50 font-display text-2xl font-bold text-brand-700 shadow-card">
            {toFa(i + 1)}
          </span>
          <h3 className="mt-4 text-base font-semibold text-ink">{s.title}</h3>
          <p className="mt-1.5 max-w-xs text-sm leading-relaxed text-ink-muted">
            {s.description}
          </p>
        </motion.li>
      ))}
    </ol>
  );
}
