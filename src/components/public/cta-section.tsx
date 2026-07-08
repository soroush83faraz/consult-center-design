"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowLeft } from "lucide-react";

/** Warm closing call-to-action on a deep evergreen panel. */
export function CtaSection() {
  const reduce = useReducedMotion();
  const reveal = reduce
    ? { animate: { opacity: 1, y: 0 }, transition: { duration: 0 } }
    : {
        initial: { opacity: 0, y: 20 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true, margin: "-80px" },
        transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] as const },
      };
  return (
    <motion.div
      {...reveal}
      className="relative overflow-hidden rounded-3xl bg-brand-700 px-6 py-14 text-center shadow-panel sm:px-12 sm:py-16"
    >
      {/* botanical arc motif */}
      <svg
        className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.14]"
        viewBox="0 0 600 300"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden
      >
        <path d="M-20 260 C 140 180 180 60 360 40" fill="none" stroke="#AEC6B7" strokeWidth="1.5" />
        <path d="M120 300 C 260 220 300 120 520 90" fill="none" stroke="#AEC6B7" strokeWidth="1.5" />
        <circle cx="520" cy="90" r="4" fill="#C69A3E" />
      </svg>

      <div className="relative mx-auto max-w-2xl">
        <h2 className="font-display text-3xl font-bold leading-tight text-white sm:text-4xl text-balance">
          برای شروع، لازم نیست همه‌چیز روشن باشد
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-brand-100 sm:text-base">
          همین‌که تصمیم بگیرید حرف بزنید، اولین قدم برداشته شده است. ما با آرامش و
          بدون قضاوت، بقیه مسیر را کنار شما هستیم.
        </p>
        <a
          href="#contact"
          className="mt-8 inline-flex h-12 items-center gap-2 rounded-xl bg-surface px-6 text-sm font-semibold text-brand-700 shadow-sm transition-transform duration-200 ease-calm hover:-translate-y-0.5 hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60"
        >
          رزرو جلسه مشاوره
          <ArrowLeft className="h-4 w-4" strokeWidth={2.2} />
        </a>
      </div>
    </motion.div>
  );
}
