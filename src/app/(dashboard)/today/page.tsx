"use client";

import { useState, useMemo } from "react";
import { CalendarX2, Printer } from "lucide-react";
import { toFa } from "@/lib/utils";
import { todaySessions } from "@/lib/data";
import { SESSION_STATUS, WEEKDAYS, JALALI_MONTHS, TODAY } from "@/lib/constants";
import type { SessionStatus } from "@/lib/types";
import { PageHeader } from "@/components/ui/page-header";
import { Button } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/empty-state";
import { Stagger } from "@/components/ui/motion";
import { SessionCard } from "@/components/session-card";

type Filter = "all" | SessionStatus;

const FILTERS: { key: Filter; label: string }[] = [
  { key: "all", label: "همه" },
  { key: "scheduled", label: "برنامه‌ریزی‌شده" },
  { key: "completed", label: "تکمیل‌شده" },
  { key: "cancelled", label: "لغوشده" },
  { key: "noshow", label: "عدم حضور" },
  { key: "rescheduled", label: "زمان‌بندی مجدد" },
];

export default function TodayPage() {
  const all = todaySessions();
  const [filter, setFilter] = useState<Filter>("all");

  const counts = useMemo(() => {
    const c: Record<string, number> = { all: all.length };
    all.forEach((s) => (c[s.status] = (c[s.status] ?? 0) + 1));
    return c;
  }, [all]);

  const visible = filter === "all" ? all : all.filter((s) => s.status === filter);
  const dateLabel = `${WEEKDAYS[TODAY.weekday]} ${toFa(TODAY.jd)} ${JALALI_MONTHS[TODAY.jm - 1]} ${toFa(TODAY.jy)}`;
  const done = counts["completed"] ?? 0;

  return (
    <div>
      <PageHeader
        eyebrow={dateLabel}
        title="جلسات امروز"
        subtitle={`${toFa(all.length)} جلسه برای امروز برنامه‌ریزی شده؛ تاکنون ${toFa(done)} جلسه تکمیل شده است.`}
        actions={
          <Button variant="secondary" icon={Printer}>
            برنامه چاپی روز
          </Button>
        }
      />

      {/* Status filter chips */}
      <div className="flex flex-wrap gap-2">
        {FILTERS.map((f) => {
          const active = filter === f.key;
          const n = counts[f.key] ?? 0;
          if (f.key !== "all" && n === 0) return null;
          return (
            <button
              key={f.key}
              onClick={() => setFilter(f.key)}
              className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-medium transition-colors ${
                active
                  ? "border-brand-200 bg-brand-50 text-brand-700"
                  : "border-line bg-surface text-ink-soft hover:bg-surface-2"
              }`}
            >
              {f.label}
              <span
                className={`tnum rounded-md px-1.5 py-0.5 text-[0.6rem] ${
                  active ? "bg-brand-100 text-brand-700" : "bg-surface-2 text-ink-muted"
                }`}
              >
                {toFa(n)}
              </span>
            </button>
          );
        })}
      </div>

      {visible.length > 0 ? (
        <Stagger className="mt-5 grid grid-cols-1 gap-4 xl:grid-cols-2">
          {visible.map((s) => (
            <SessionCard key={s.id} session={s} />
          ))}
        </Stagger>
      ) : (
        <div className="mt-5">
          <EmptyState
            icon={CalendarX2}
            title="جلسه‌ای با این وضعیت نیست"
            description={`هیچ جلسه‌ای با وضعیت «${SESSION_STATUS[filter as SessionStatus]?.label ?? ""}» برای امروز ثبت نشده است. فیلتر دیگری را انتخاب کنید.`}
            action={
              <Button variant="soft" onClick={() => setFilter("all")}>
                نمایش همه جلسات
              </Button>
            }
          />
        </div>
      )}
    </div>
  );
}
