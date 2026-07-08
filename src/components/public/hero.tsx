"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowLeft,
  ShieldCheck,
  Video,
  Stethoscope,
  Activity,
} from "lucide-react";
import { consultants } from "@/lib/data/consultants";
import { toFa } from "@/lib/utils";

const CHIPS = [
  { icon: Video, label: "جلسات حضوری و آنلاین" },
  { icon: ShieldCheck, label: "محرمانگی کامل اطلاعات" },
  { icon: Stethoscope, label: "مشاوران متخصص" },
  { icon: Activity, label: "پیگیری منظم روند درمان" },
];

const EASE = [0.22, 1, 0.36, 1] as const;
const rise = (delay: number) => ({
  initial: { opacity: 0, y: 16 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, delay, ease: EASE },
});

export function Hero() {
  const reduce = useReducedMotion();
  const anim = (delay: number) => (reduce ? {} : rise(delay));
  const featured = consultants.filter((c) => c.avatar).slice(0, 3);

  return (
    <section id="top" className="relative overflow-hidden">
      {/* ambient warmth */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute right-0 top-0 h-80 w-80 rounded-full bg-brand-100/40 blur-3xl" />
        <div className="absolute -left-20 top-40 h-72 w-72 rounded-full bg-saffron-soft/40 blur-3xl" />
      </div>

      <div className="mx-auto grid max-w-[1200px] items-center gap-12 px-4 pb-16 pt-10 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10 lg:pb-24 lg:pt-16 lg:px-8">
        {/* Text (RTL start = right) */}
        <div>
          <motion.span
            {...anim(0)}
            className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-3 py-1.5 text-2xs font-medium text-brand-700 shadow-card"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-saffron" />
            کلینیک سلامت روان آرام
          </motion.span>

          <motion.h1
            {...anim(0.08)}
            className="mt-5 font-display text-4xl font-bold leading-[1.15] text-ink sm:text-5xl lg:text-[3.7rem] text-balance"
          >
            گاهی یک گفت‌وگوی امن،
            <br className="hidden sm:block" /> آغاز یک{" "}
            <span className="text-brand-600">تغییر آرام</span> است.
          </motion.h1>

          <motion.p
            {...anim(0.16)}
            className="mt-5 max-w-xl text-base leading-relaxed text-ink-muted sm:text-lg"
          >
            کلینیک آرام فضایی خصوصی و بی‌قضاوت برای مشاوره و روان‌درمانی است؛ با
            مشاورانی که با صبر و دقت، حضوری یا آنلاین، کنار شما هستند.
          </motion.p>

          <motion.div {...rise(0.24)} className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#contact"
              className="inline-flex h-12 items-center gap-2 rounded-xl bg-brand px-6 text-sm font-semibold text-white shadow-sm transition-transform duration-200 ease-calm hover:-translate-y-0.5 hover:bg-brand-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/40 focus-visible:ring-offset-2"
            >
              رزرو جلسه مشاوره
              <ArrowLeft className="h-4 w-4" strokeWidth={2.2} />
            </a>
            <a
              href="#consultants"
              className="inline-flex h-12 items-center rounded-xl border border-line bg-surface px-6 text-sm font-semibold text-ink transition-colors hover:bg-surface-2"
            >
              مشاهده مشاوران
            </a>
          </motion.div>

          <motion.ul {...rise(0.32)} className="mt-9 grid grid-cols-1 gap-x-6 gap-y-3 sm:grid-cols-2">
            {CHIPS.map((c) => (
              <li key={c.label} className="flex items-center gap-2.5 text-sm text-ink-soft">
                <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-brand-50 text-brand-600">
                  <c.icon className="h-3.5 w-3.5" strokeWidth={2} />
                </span>
                {c.label}
              </li>
            ))}
          </motion.ul>
        </div>

        {/* Atmosphere panel (end = left) */}
        <motion.div
          initial={reduce ? false : { opacity: 0, scale: 0.97 }}
          animate={reduce ? undefined : { opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.15, ease: EASE }}
          className="relative min-h-[420px] overflow-hidden rounded-[1.75rem] bg-brand-700 shadow-panel lg:min-h-[500px]"
        >
          <div className="absolute inset-0 bg-gradient-to-bl from-brand-600/40 to-brand-800/60" />
          {/* botanical arcs */}
          <svg className="absolute inset-0 h-full w-full opacity-30" viewBox="0 0 400 500" preserveAspectRatio="xMidYMid slice" aria-hidden>
            <path d="M-20 420 C 120 320 120 180 300 120" fill="none" stroke="#AEC6B7" strokeWidth="1.5" />
            <path d="M40 500 C 200 380 220 220 420 160" fill="none" stroke="#AEC6B7" strokeWidth="1.5" />
            <path d="M-40 300 C 80 260 120 200 200 120" fill="none" stroke="#83A793" strokeWidth="1" />
            <circle cx="300" cy="120" r="5" fill="#C69A3E" />
          </svg>

          {/* large faint leaf */}
          <svg className="absolute -left-8 -top-8 h-56 w-56 text-brand-500/25" viewBox="0 0 24 24" fill="none" aria-hidden>
            <path d="M4 13c0-5 4-9 9-9 3 0 5 1 7 2-1 8-6 12-11 12-2 0-4-1-5-2" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M7 17c2-3 4-5 8-7" stroke="currentColor" strokeWidth="1" strokeLinecap="round" />
          </svg>

          <p className="absolute right-7 top-8 max-w-[15rem] font-display text-2xl leading-snug text-brand-50">
            «همین‌جا، کنار شما، بدون قضاوت.»
          </p>

          {/* availability card */}
          <div className="absolute inset-x-6 bottom-6 rounded-2xl border border-white/15 bg-surface/95 p-4 shadow-raised backdrop-blur">
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-2 text-sm font-semibold text-ink">
                <span className="relative flex h-2.5 w-2.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-status-completed opacity-60" />
                  <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-status-completed" />
                </span>
                پذیرش امروز باز است
              </span>
              <span className="text-2xs text-ink-muted">۸ صبح تا ۸ شب</span>
            </div>
            <div className="mt-3 flex items-center gap-3">
              <div className="flex -space-x-3 space-x-reverse">
                {featured.map((c) => (
                  <Image
                    key={c.id}
                    src={c.avatar as string}
                    alt=""
                    width={36}
                    height={36}
                    className="h-9 w-9 rounded-full object-cover ring-2 ring-surface"
                  />
                ))}
              </div>
              <p className="text-xs text-ink-soft">
                <span className="font-semibold text-ink">
                  {toFa(consultants.length)} مشاور
                </span>{" "}
                آماده گفت‌وگو با شما هستند
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
