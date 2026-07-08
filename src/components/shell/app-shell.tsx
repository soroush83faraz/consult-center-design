"use client";

import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import { MotionConfig, AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { SidebarContent } from "./sidebar";
import { Topbar } from "./topbar";

export function AppShell({ children }: { children: React.ReactNode }) {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const pathname = usePathname();

  // Close the mobile drawer whenever the route changes.
  useEffect(() => {
    setDrawerOpen(false);
  }, [pathname]);

  return (
    <MotionConfig reducedMotion="user">
      <div className="flex min-h-screen">
        {/* Desktop sidebar — pinned to the right (RTL start) */}
        <aside className="sticky top-0 hidden h-screen w-64 shrink-0 border-l border-line lg:block">
          <SidebarContent />
        </aside>

        {/* Mobile drawer */}
        <AnimatePresence>
          {drawerOpen && (
            <>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
                onClick={() => setDrawerOpen(false)}
                className="fixed inset-0 z-40 bg-ink/30 backdrop-blur-sm lg:hidden"
              />
              <motion.aside
                initial={{ x: "100%" }}
                animate={{ x: 0 }}
                exit={{ x: "100%" }}
                transition={{ type: "spring", stiffness: 380, damping: 40 }}
                className="fixed inset-y-0 right-0 z-50 w-72 border-l border-line shadow-panel lg:hidden"
              >
                <button
                  onClick={() => setDrawerOpen(false)}
                  className="absolute left-3 top-4 z-10 inline-flex h-9 w-9 items-center justify-center rounded-lg text-ink-soft transition-colors hover:bg-surface-2"
                  aria-label="بستن منو"
                >
                  <X className="h-5 w-5" />
                </button>
                <SidebarContent onNavigate={() => setDrawerOpen(false)} />
              </motion.aside>
            </>
          )}
        </AnimatePresence>

        {/* Main column */}
        <div className="flex min-w-0 flex-1 flex-col">
          <Topbar onMenuClick={() => setDrawerOpen(true)} />
          <main className="flex-1 px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
            <motion.div
              key={pathname}
              initial={{ y: 10 }}
              animate={{ y: 0 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="mx-auto w-full max-w-[1180px]"
            >
              {children}
            </motion.div>
          </main>
          <footer className="border-t border-line px-4 py-5 text-center sm:px-6 lg:px-8">
            <p className="text-2xs text-ink-muted">
              کلینیک سلامت روان آرام · نسخه نمایشی رابط کاربری · داده‌ها نمونه و
              غیرواقعی هستند
            </p>
          </footer>
        </div>
      </div>
    </MotionConfig>
  );
}
