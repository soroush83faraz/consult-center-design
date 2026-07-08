"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { LucideIcon } from "lucide-react";

export function TrustFeature({
  icon: Icon,
  title,
  description,
  index = 0,
}: {
  icon: LucideIcon;
  title: string;
  description: string;
  index?: number;
}) {
  const reduce = useReducedMotion();
  const reveal = reduce
    ? { animate: { opacity: 1, y: 0 }, transition: { duration: 0 } }
    : {
        initial: { opacity: 0, y: 14 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true, margin: "-60px" },
        transition: { duration: 0.5, delay: (index % 3) * 0.07, ease: [0.22, 1, 0.36, 1] as const },
      };

  return (
    <motion.div {...reveal} className="flex gap-4">
      <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-surface text-brand-600 shadow-card ring-1 ring-line">
        <Icon className="h-5 w-5" strokeWidth={1.8} />
      </span>
      <div>
        <h3 className="text-base font-semibold text-ink">{title}</h3>
        <p className="mt-1 text-sm leading-relaxed text-ink-muted">
          {description}
        </p>
      </div>
    </motion.div>
  );
}
