"use client";

import { motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";

/** Section intro: eyebrow with a short rule, Markazi display title, lead. */
export function SectionHeader({
  eyebrow,
  title,
  lead,
  align = "center",
  className,
}: {
  eyebrow: string;
  title: string;
  lead?: string;
  align?: "center" | "start";
  className?: string;
}) {
  const reduce = useReducedMotion();
  const reveal = reduce
    ? { animate: { opacity: 1, y: 0 }, transition: { duration: 0 } }
    : {
        initial: { opacity: 0, y: 14 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true, margin: "-80px" },
        transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] as const },
      };
  return (
    <motion.div
      {...reveal}
      className={cn(
        "flex flex-col gap-3",
        align === "center" ? "items-center text-center" : "items-start text-right",
        className,
      )}
    >
      <span className="inline-flex items-center gap-2">
        <span className="h-px w-6 bg-brand-300" />
        <span className="eyebrow text-brand-600">{eyebrow}</span>
        <span className="h-px w-6 bg-brand-300" />
      </span>
      <h2 className="font-display text-3xl font-bold leading-tight text-ink sm:text-4xl text-balance">
        {title}
      </h2>
      {lead && (
        <p
          className={cn(
            "max-w-2xl text-sm leading-relaxed text-ink-muted sm:text-base",
            align === "center" ? "mx-auto" : "",
          )}
        >
          {lead}
        </p>
      )}
    </motion.div>
  );
}
