"use client";

import { useState, useMemo } from "react";
import { BellRing, AlertTriangle, CheckCircle2, ClipboardCheck } from "lucide-react";
import { toFa, pct } from "@/lib/utils";
import { followUps } from "@/lib/data";
import type { FollowUpStatus, FollowUpPriority } from "@/lib/types";
import { PageHeader } from "@/components/ui/page-header";
import { EmptyState } from "@/components/ui/empty-state";
import { Button } from "@/components/ui/button";
import { Stagger } from "@/components/ui/motion";
import { Meter } from "@/components/ui/meter";
import { FollowUpItem } from "@/components/followup-item";

type StatusFilter = "all" | FollowUpStatus;
type PriorityFilter = "all" | FollowUpPriority;

const STATUS_FILTERS: { key: StatusFilter; label: string }[] = [
  { key: "all", label: "همه" },
  { key: "overdue", label: "معوق" },
  { key: "pending", label: "در انتظار" },
  { key: "done", label: "انجام‌شده" },
];

const PRIORITY_FILTERS: { key: PriorityFilter; label: string }[] = [
  { key: "all", label: "همه" },
  { key: "high", label: "فوری" },
  { key: "medium", label: "متوسط" },
  { key: "low", label: "عادی" },
];

export default function FollowUpsPage() {
  const [status, setStatus] = useState<StatusFilter>("all");
  const [priority, setPriority] = useState<PriorityFilter>("all");

  const open = followUps.filter((f) => f.status !== "done").length;
  const overdue = followUps.filter((f) => f.status === "overdue").length;
  const done = followUps.filter((f) => f.status === "done").length;
  const completion = pct(done, followUps.length);

  const filtered = useMemo(
    () =>
      followUps.filter((f) => {
        if (status !== "all" && f.status !== status) return false;
        if (priority !== "all" && f.priority !== priority) return false;
        return true;
      }),
    [status, priority],
  );

  const summary = [
    { icon: BellRing, value: open, label: "پیگیری باز", tone: "text-status-scheduled" },
    { icon: AlertTriangle, value: overdue, label: "معوق", tone: "text-risk-high" },
    { icon: CheckCircle2, value: done, label: "انجام‌شده", tone: "text-status-completed" },
  ];

  return (
    <div>
      <PageHeader
        eyebrow="مراقبت پیوسته"
        title="پیگیری‌ها"
        subtitle="فهرست کارهای پیگیری برای مراجعین و جلسات، مرتب‌شده بر اساس فوریت و زمان سررسید."
        actions={<Button icon={ClipboardCheck}>پیگیری جدید</Button>}
      />

      {/* Summary */}
      <div className="mb-6 grid grid-cols-1 gap-4 md:grid-cols-4">
        {summary.map((s) => (
          <div
            key={s.label}
            className="flex items-center gap-3 rounded-2xl border border-line bg-surface p-4 shadow-card"
          >
            <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-surface-2">
              <s.icon className={`h-5 w-5 ${s.tone}`} strokeWidth={1.9} />
            </span>
            <div>
              <p className="tnum font-display text-2xl font-semibold text-ink">
                {toFa(s.value)}
              </p>
              <p className="text-2xs text-ink-muted">{s.label}</p>
            </div>
          </div>
        ))}
        <div className="flex flex-col justify-center rounded-2xl border border-line bg-surface p-4 shadow-card">
          <div className="mb-1 flex items-baseline justify-between">
            <span className="text-xs text-ink-soft">نرخ تکمیل</span>
            <span className="tnum text-sm font-semibold text-status-completed">
              {toFa(completion)}٪
            </span>
          </div>
          <Meter value={done} max={followUps.length} color="#3F7256" />
        </div>
      </div>

      {/* Filters */}
      <div className="mb-5 flex flex-col gap-3 rounded-2xl border border-line bg-surface p-4 shadow-card sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="ml-1 text-2xs font-medium text-ink-muted">وضعیت:</span>
          {STATUS_FILTERS.map((f) => (
            <button
              key={f.key}
              onClick={() => setStatus(f.key)}
              className={`rounded-lg border px-2.5 py-1 text-2xs font-medium transition-colors ${
                status === f.key
                  ? "border-brand-200 bg-brand-50 text-brand-700"
                  : "border-line bg-surface text-ink-soft hover:bg-surface-2"
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="ml-1 text-2xs font-medium text-ink-muted">اولویت:</span>
          {PRIORITY_FILTERS.map((f) => (
            <button
              key={f.key}
              onClick={() => setPriority(f.key)}
              className={`rounded-lg border px-2.5 py-1 text-2xs font-medium transition-colors ${
                priority === f.key
                  ? "border-brand-200 bg-brand-50 text-brand-700"
                  : "border-line bg-surface text-ink-soft hover:bg-surface-2"
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>

      {filtered.length > 0 ? (
        <Stagger className="grid grid-cols-1 gap-4 lg:grid-cols-2">
          {filtered.map((f) => (
            <FollowUpItem key={f.id} followUp={f} />
          ))}
        </Stagger>
      ) : (
        <EmptyState
          icon={ClipboardCheck}
          title="پیگیری‌ای با این فیلترها نیست"
          description="همه پیگیری‌های این دسته رسیدگی شده‌اند. فیلتر دیگری را امتحان کنید."
          action={
            <Button
              variant="soft"
              onClick={() => {
                setStatus("all");
                setPriority("all");
              }}
            >
              نمایش همه
            </Button>
          }
        />
      )}
    </div>
  );
}
