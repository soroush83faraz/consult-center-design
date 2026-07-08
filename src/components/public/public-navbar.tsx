"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X, ArrowLeft } from "lucide-react";
import { cn } from "@/lib/utils";
import { clinicInfo } from "@/lib/data/clinic";

const LINKS = [
  { href: "#top", label: "خانه" },
  { href: "#services", label: "خدمات" },
  { href: "#consultants", label: "مشاوران" },
  { href: "#reviews", label: "نظرات" },
  { href: "#faq", label: "پرسش‌های رایج" },
  { href: "#contact", label: "تماس با ما" },
];

function LeafMark() {
  return (
    <span className="relative inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-brand text-surface shadow-sm">
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" aria-hidden>
        <path
          d="M4 13c0-5 4-9 9-9 3 0 5 1 7 2-1 8-6 12-11 12-2 0-4-1-5-2"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path d="M7 17c2-3 4-5 8-7" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      </svg>
      <span className="absolute -left-0.5 -top-0.5 h-2 w-2 rounded-full bg-saffron ring-2 ring-brand" />
    </span>
  );
}

export function PublicNavbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "sticky top-0 z-40 transition-colors duration-300",
        scrolled
          ? "border-b border-line bg-canvas/85 backdrop-blur-md"
          : "border-b border-transparent bg-transparent",
      )}
    >
      <div className="mx-auto flex h-20 max-w-[1200px] items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        {/* Brand (RTL start = right) */}
        <Link href="#top" className="flex items-center gap-3">
          <LeafMark />
          <span className="leading-tight">
            <span className="block font-display text-xl font-bold text-ink">
              {clinicInfo.name}
            </span>
            <span className="block text-2xs text-ink-muted">کلینیک سلامت روان</span>
          </span>
        </Link>

        {/* Center links (desktop) */}
        <nav className="hidden items-center gap-1 lg:flex">
          {LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="rounded-lg px-3 py-2 text-sm font-medium text-ink-soft transition-colors hover:bg-surface-2 hover:text-brand-700"
            >
              {l.label}
            </a>
          ))}
        </nav>

        {/* CTAs (end = left) */}
        <div className="flex items-center gap-2">
          <a
            href="#consultants"
            className="hidden rounded-xl px-4 py-2.5 text-sm font-medium text-brand-700 transition-colors hover:bg-brand-50 md:inline-flex"
          >
            مشاهده مشاوران
          </a>
          <a
            href="#contact"
            className="hidden items-center gap-1.5 rounded-xl bg-brand px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-brand-600 sm:inline-flex"
          >
            رزرو جلسه مشاوره
            <ArrowLeft className="h-4 w-4" strokeWidth={2.2} />
          </a>
          <button
            onClick={() => setMenuOpen(true)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-line bg-surface text-ink-soft transition-colors hover:bg-surface-2 lg:hidden"
            aria-label="باز کردن منو"
          >
            <Menu className="h-5 w-5" />
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      <AnimatePresence>
        {menuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setMenuOpen(false)}
              className="fixed inset-0 z-40 bg-ink/30 backdrop-blur-sm lg:hidden"
            />
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", stiffness: 380, damping: 40 }}
              className="fixed inset-y-0 right-0 z-50 flex w-72 flex-col bg-surface p-5 shadow-panel lg:hidden"
            >
              <div className="mb-6 flex items-center justify-between">
                <span className="flex items-center gap-2">
                  <LeafMark />
                  <span className="font-display text-lg font-bold text-ink">
                    {clinicInfo.name}
                  </span>
                </span>
                <button
                  onClick={() => setMenuOpen(false)}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-ink-soft transition-colors hover:bg-surface-2"
                  aria-label="بستن منو"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
              <nav className="flex flex-col gap-1">
                {LINKS.map((l) => (
                  <a
                    key={l.href}
                    href={l.href}
                    onClick={() => setMenuOpen(false)}
                    className="rounded-xl px-3 py-3 text-sm font-medium text-ink-soft transition-colors hover:bg-surface-2 hover:text-brand-700"
                  >
                    {l.label}
                  </a>
                ))}
              </nav>
              <a
                href="#contact"
                onClick={() => setMenuOpen(false)}
                className="mt-auto inline-flex items-center justify-center gap-1.5 rounded-xl bg-brand px-4 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-brand-600"
              >
                رزرو جلسه مشاوره
                <ArrowLeft className="h-4 w-4" strokeWidth={2.2} />
              </a>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}
