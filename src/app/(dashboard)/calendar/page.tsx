"use client";

import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import { ChevronRight, ChevronLeft, CalendarX2 } from "lucide-react";
import { cn, toFa } from "@/lib/utils";
import { sessions } from "@/lib/data";
import { WEEKDAYS, WEEKDAYS_SHORT, JALALI_MONTHS, TODAY } from "@/lib/constants";
import type { Session } from "@/lib/types";
import { PageHeader } from "@/components/ui/page-header";
import { EmptyState } from "@/components/ui/empty-state";
import { Stagger } from "@/components/ui/motion";
import { SessionCard } from "@/components/session-card";
import { SessionChip } from "@/components/calendar/session-chip";

type View = "month" | "week" | "day";

const VIEWS: { key: View; label: string }[] = [
  { key: "day", label: "روز" },
  { key: "week", label: "هفته" },
  { key: "month", label: "ماه" },
];

const STATUS_HEX: Record<Session["status"], string> = {
  scheduled: "#4C6F7C",
  completed: "#3F7256",
  cancelled: "#9E524C",
  noshow: "#B07E33",
  rescheduled: "#6E5C86",
};

const LEGEND = [
  { label: "برنامه‌ریزی‌شده", color: STATUS_HEX.scheduled },
  { label: "تکمیل‌شده", color: STATUS_HEX.completed },
  { label: "لغوشده", color: STATUS_HEX.cancelled },
  { label: "عدم حضور", color: STATUS_HEX.noshow },
  { label: "زمان‌بندی مجدد", color: STATUS_HEX.rescheduled },
];

export default function CalendarPage() {
  const [view, setView] = useState<View>("month");
  const [selectedDay, setSelectedDay] = useState<number>(TODAY.jd);

  const byDay = useMemo(() => {
    const map: Record<number, Session[]> = {};
    sessions.forEach((s) => {
      (map[s.date.jd] ??= []).push(s);
    });
    Object.values(map).forEach((arr) =>
      arr.sort((a, b) => a.time.localeCompare(b.time)),
    );
    return map;
  }, []);

  // Build the month grid: leading blanks + days, chunked into weeks of 7.
  const cells: (number | null)[] = [
    ...Array(TODAY.firstWeekdayIndex).fill(null),
    ...Array.from({ length: TODAY.monthDays }, (_, i) => i + 1),
  ];
  while (cells.length % 7 !== 0) cells.push(null);
  const weeks: (number | null)[][] = [];
  for (let i = 0; i < cells.length; i += 7) weeks.push(cells.slice(i, i + 7));

  const monthLabel = `${JALALI_MONTHS[TODAY.jm - 1]} ${toFa(TODAY.jy)}`;
  const selectedSessions = byDay[selectedDay] ?? [];
  const weekOfSelected =
    weeks.find((w) => w.includes(selectedDay)) ?? weeks[0];

  function selectDay(jd: number, switchView = true) {
    setSelectedDay(jd);
    if (switchView) setView("day");
  }

  return (
    <div>
      <PageHeader
        eyebrow="برنامه کلینیک"
        title="تقویم جلسات"
        subtitle="نمای ماهانه، هفتگی و روزانه از تمام جلسات کلینیک با تفکیک وضعیت هر جلسه."
        actions={
          <div className="inline-flex rounded-xl border border-line bg-surface p-1">
            {VIEWS.map((v) => (
              <button
                key={v.key}
                onClick={() => setView(v.key)}
                className={cn(
                  "relative rounded-lg px-3.5 py-1.5 text-xs font-medium transition-colors",
                  view === v.key ? "text-brand-700" : "text-ink-muted hover:text-ink",
                )}
              >
                {view === v.key && (
                  <motion.span
                    layoutId="cal-view"
                    className="absolute inset-0 -z-10 rounded-lg bg-brand-50"
                    transition={{ type: "spring", stiffness: 400, damping: 32 }}
                  />
                )}
                {v.label}
              </button>
            ))}
          </div>
        }
      />

      {/* Month bar */}
      <div className="mb-4 flex items-center justify-between rounded-2xl border border-line bg-surface px-4 py-3 shadow-card">
        <div className="flex items-center gap-2">
          <button
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-ink-muted transition-colors hover:bg-surface-2"
            aria-label="ماه بعد"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
          <span className="min-w-32 text-center font-display text-lg font-semibold text-ink">
            {monthLabel}
          </span>
          <button
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-ink-muted transition-colors hover:bg-surface-2"
            aria-label="ماه قبل"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
        </div>
        <div className="hidden flex-wrap items-center gap-x-3 gap-y-1 sm:flex">
          {LEGEND.map((l) => (
            <span key={l.label} className="inline-flex items-center gap-1 text-[0.6rem] text-ink-muted">
              <span className="h-2 w-2 rounded-full" style={{ backgroundColor: l.color }} />
              {l.label}
            </span>
          ))}
        </div>
      </div>

      {/* MONTH VIEW */}
      {view === "month" && (
        <div className="overflow-hidden rounded-2xl border border-line bg-surface shadow-card">
          <div className="grid grid-cols-7 border-b border-line bg-surface-2/50">
            {WEEKDAYS.map((d, i) => (
              <div
                key={d}
                className="px-2 py-2.5 text-center text-2xs font-semibold text-ink-muted"
              >
                <span className="hidden sm:inline">{d}</span>
                <span className="sm:hidden">{WEEKDAYS_SHORT[i]}</span>
              </div>
            ))}
          </div>
          <div className="grid grid-cols-7">
            {weeks.flat().map((jd, i) => {
              if (jd === null)
                return <div key={i} className="min-h-24 border-b border-l border-line bg-surface-2/30" />;
              const daySessions = byDay[jd] ?? [];
              const isToday = jd === TODAY.jd;
              const isFriday = (2 + (jd - 1)) % 7 === 6;
              return (
                <div
                  key={i}
                  className={cn(
                    "min-h-24 border-b border-l border-line p-1.5 transition-colors last:border-l-0 sm:min-h-28",
                    isFriday && "bg-surface-2/30",
                    isToday && "bg-brand-50/40",
                  )}
                >
                  <button
                    onClick={() => selectDay(jd)}
                    className={cn(
                      "mb-1 inline-flex h-6 w-6 items-center justify-center rounded-full text-2xs font-semibold transition-colors",
                      isToday
                        ? "bg-brand text-white"
                        : "text-ink-soft hover:bg-surface-2",
                    )}
                  >
                    {toFa(jd)}
                  </button>
                  <div className="flex flex-col gap-1">
                    {daySessions.slice(0, 2).map((s) => (
                      <SessionChip key={s.id} session={s} compact />
                    ))}
                    {daySessions.length > 2 && (
                      <button
                        onClick={() => selectDay(jd)}
                        className="rounded-md px-1 py-0.5 text-right text-[0.6rem] font-medium text-brand-600 hover:bg-brand-50"
                      >
                        + {toFa(daySessions.length - 2)} جلسه دیگر
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* WEEK VIEW */}
      {view === "week" && (
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-7">
          {weekOfSelected.map((jd, i) => {
            if (jd === null)
              return (
                <div
                  key={i}
                  className="hidden rounded-2xl border border-dashed border-line bg-surface-2/30 sm:block"
                />
              );
            const daySessions = byDay[jd] ?? [];
            const isToday = jd === TODAY.jd;
            const wd = (2 + (jd - 1)) % 7;
            return (
              <div
                key={i}
                className={cn(
                  "flex flex-col rounded-2xl border bg-surface p-2 shadow-card",
                  isToday ? "border-brand-200" : "border-line",
                )}
              >
                <button
                  onClick={() => selectDay(jd)}
                  className="mb-2 flex items-center justify-between rounded-lg px-1.5 py-1 hover:bg-surface-2"
                >
                  <span className="text-2xs text-ink-muted">{WEEKDAYS[wd]}</span>
                  <span
                    className={cn(
                      "tnum inline-flex h-6 w-6 items-center justify-center rounded-full text-2xs font-semibold",
                      isToday ? "bg-brand text-white" : "text-ink",
                    )}
                  >
                    {toFa(jd)}
                  </span>
                </button>
                <div className="flex flex-col gap-1.5">
                  {daySessions.length > 0 ? (
                    daySessions.map((s) => <SessionChip key={s.id} session={s} />)
                  ) : (
                    <span className="px-1 py-3 text-center text-[0.6rem] text-ink-faint">
                      بدون جلسه
                    </span>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* DAY VIEW */}
      {view === "day" && (
        <div>
          <div className="mb-4 flex items-center gap-2">
            <span className="font-display text-lg font-semibold text-ink">
              {WEEKDAYS[(2 + (selectedDay - 1)) % 7]} {toFa(selectedDay)} {JALALI_MONTHS[TODAY.jm - 1]}
            </span>
            <span className="rounded-lg bg-surface-2 px-2 py-0.5 text-2xs font-medium text-ink-muted">
              {toFa(selectedSessions.length)} جلسه
            </span>
          </div>
          {selectedSessions.length > 0 ? (
            <Stagger className="grid grid-cols-1 gap-4 xl:grid-cols-2">
              {selectedSessions.map((s) => (
                <SessionCard key={s.id} session={s} />
              ))}
            </Stagger>
          ) : (
            <EmptyState
              icon={CalendarX2}
              title="این روز جلسه‌ای ندارد"
              description="برای این تاریخ جلسه‌ای ثبت نشده است. از نمای ماه، روز دیگری را انتخاب کنید."
            />
          )}
        </div>
      )}
    </div>
  );
}
