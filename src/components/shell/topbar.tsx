"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, Search, Bell, Plus } from "lucide-react";
import { cn, toFa } from "@/lib/utils";
import { CLINIC, TODAY, WEEKDAYS, JALALI_MONTHS } from "@/lib/constants";
import { urgentFollowUps, getPatient } from "@/lib/data";
import { Button } from "@/components/ui/button";

const todayLabel = `${WEEKDAYS[TODAY.weekday]} ${toFa(TODAY.jd)} ${JALALI_MONTHS[TODAY.jm - 1]} ${toFa(TODAY.jy)}`;

export function Topbar({ onMenuClick }: { onMenuClick: () => void }) {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [notifOpen, setNotifOpen] = useState(false);
  const notifRef = useRef<HTMLDivElement>(null);
  const alerts = urgentFollowUps();

  useEffect(() => {
    function onClick(e: MouseEvent) {
      if (notifRef.current && !notifRef.current.contains(e.target as Node)) {
        setNotifOpen(false);
      }
    }
    document.addEventListener("mousedown", onClick);
    return () => document.removeEventListener("mousedown", onClick);
  }, []);

  function onSearch(e: React.FormEvent) {
    e.preventDefault();
    router.push(
      query.trim() ? `/patients?q=${encodeURIComponent(query.trim())}` : "/patients",
    );
  }

  return (
    <header className="sticky top-0 z-30 border-b border-line bg-canvas/85 backdrop-blur-md">
      <div className="flex h-16 items-center gap-3 px-4 sm:px-6 lg:px-8">
        <button
          onClick={onMenuClick}
          className="inline-flex h-10 w-10 items-center justify-center rounded-xl text-ink-soft transition-colors hover:bg-surface-2 lg:hidden"
          aria-label="باز کردن منو"
        >
          <Menu className="h-5 w-5" />
        </button>

        <form onSubmit={onSearch} className="relative flex-1 max-w-md">
          <Search className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            type="search"
            placeholder="جست‌وجوی مراجع، مشاور یا جلسه…"
            className="h-10 w-full rounded-xl border border-line bg-surface pr-10 pl-3 text-sm text-ink placeholder:text-ink-muted transition-colors focus:border-brand-300 focus:outline-none focus:ring-4 focus:ring-brand/10"
            aria-label="جست‌وجو"
          />
        </form>

        <div className="mr-auto flex items-center gap-2">
          <div className="hidden items-center gap-2 rounded-xl border border-line bg-surface px-3 py-2 md:flex">
            <span className="h-2 w-2 rounded-full bg-status-completed" />
            <span className="text-xs font-medium text-ink-soft">
              {todayLabel}
            </span>
          </div>

          <div className="relative" ref={notifRef}>
            <button
              onClick={() => setNotifOpen((v) => !v)}
              className={cn(
                "relative inline-flex h-10 w-10 items-center justify-center rounded-xl border border-line bg-surface text-ink-soft transition-colors hover:bg-surface-2",
                notifOpen && "bg-surface-2 text-ink",
              )}
              aria-label="اعلان‌ها"
              aria-expanded={notifOpen}
            >
              <Bell className="h-[1.15rem] w-[1.15rem]" strokeWidth={1.9} />
              {alerts.length > 0 && (
                <span className="absolute -left-0.5 -top-0.5 inline-flex h-4 min-w-4 items-center justify-center rounded-full bg-risk-high px-1 text-[9px] font-bold text-white ring-2 ring-canvas">
                  {toFa(alerts.length)}
                </span>
              )}
            </button>

            <AnimatePresence>
              {notifOpen && (
                <motion.div
                  initial={{ opacity: 0, y: -6, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -6, scale: 0.98 }}
                  transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute left-0 mt-2 w-80 origin-top-left overflow-hidden rounded-2xl border border-line bg-surface shadow-raised"
                >
                  <div className="flex items-center justify-between border-b border-line px-4 py-3">
                    <p className="text-sm font-semibold text-ink">
                      نیازمند توجه
                    </p>
                    <span className="text-2xs text-ink-muted">
                      {toFa(alerts.length)} مورد باز
                    </span>
                  </div>
                  <ul className="max-h-80 overflow-y-auto py-1">
                    {alerts.map((f) => {
                      const patient = getPatient(f.patientId);
                      return (
                        <li key={f.id}>
                          <Link
                            href={`/patients/${f.patientId}`}
                            onClick={() => setNotifOpen(false)}
                            className="flex gap-3 px-4 py-2.5 transition-colors hover:bg-surface-2"
                          >
                            <span
                              className={cn(
                                "mt-1.5 h-2 w-2 shrink-0 rounded-full",
                                f.priority === "high"
                                  ? "bg-risk-high"
                                  : "bg-risk-medium",
                              )}
                            />
                            <span className="min-w-0">
                              <span className="block truncate text-sm font-medium text-ink">
                                {f.title}
                              </span>
                              <span className="block truncate text-2xs text-ink-muted">
                                {patient?.name} · {f.dueLabel}
                              </span>
                            </span>
                          </Link>
                        </li>
                      );
                    })}
                  </ul>
                  <Link
                    href="/followups"
                    onClick={() => setNotifOpen(false)}
                    className="block border-t border-line px-4 py-3 text-center text-xs font-medium text-brand-600 transition-colors hover:bg-brand-50"
                  >
                    مشاهده همه پیگیری‌ها
                  </Link>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <Link href="/calendar" className="hidden sm:block">
            <Button size="md" icon={Plus}>
              جلسه جدید
            </Button>
          </Link>
        </div>
      </div>
    </header>
  );
}
