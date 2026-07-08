"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  CalendarCheck,
  Users,
  AlertTriangle,
  Stethoscope,
  ArrowLeft,
  Sun,
  BellRing,
} from "lucide-react";
import { toFa, pct } from "@/lib/utils";
import {
  dashboardSummary,
  todaySessions,
  upcomingSessions,
  urgentFollowUps,
  highPriorityPatients,
  consultants,
} from "@/lib/data";
import { SESSION_STATUS, WEEKDAYS, JALALI_MONTHS, TODAY } from "@/lib/constants";
import type { SessionStatus } from "@/lib/types";
import { PageHeader } from "@/components/ui/page-header";
import { StatCard } from "@/components/ui/stat-card";
import { Panel } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Stagger, Rise } from "@/components/ui/motion";
import { Meter } from "@/components/ui/meter";
import { Avatar } from "@/components/ui/avatar";
import { RiskBadge } from "@/components/ui/badge";
import { SessionRow } from "@/components/session-card";
import { FollowUpItem } from "@/components/followup-item";
import { Donut, DonutLegend, type DonutSegment } from "@/components/charts/donut";

const STATUS_HEX: Record<SessionStatus, string> = {
  scheduled: "#4C6F7C",
  completed: "#3F7256",
  cancelled: "#9E524C",
  noshow: "#B07E33",
  rescheduled: "#6E5C86",
};

export default function DashboardPage() {
  const s = dashboardSummary();
  const today = todaySessions();
  const upcoming = upcomingSessions(4);
  const alerts = urgentFollowUps();
  const priority = highPriorityPatients().slice(0, 4);
  const workloadTop = [...consultants]
    .filter((c) => c.availability !== "leave")
    .sort((a, b) => pct(b.weeklyBooked, b.weeklyCapacity) - pct(a.weeklyBooked, a.weeklyCapacity))
    .slice(0, 4);

  const statusCounts = today.reduce(
    (acc, sess) => {
      acc[sess.status] = (acc[sess.status] ?? 0) + 1;
      return acc;
    },
    {} as Record<SessionStatus, number>,
  );
  const statusSegments: DonutSegment[] = (
    Object.keys(SESSION_STATUS) as SessionStatus[]
  )
    .filter((k) => statusCounts[k])
    .map((k) => ({
      label: SESSION_STATUS[k].label,
      value: statusCounts[k],
      color: STATUS_HEX[k],
    }));

  const dateLabel = `${WEEKDAYS[TODAY.weekday]} ${toFa(TODAY.jd)} ${JALALI_MONTHS[TODAY.jm - 1]} ${toFa(TODAY.jy)}`;

  return (
    <div>
      <PageHeader
        eyebrow={dateLabel}
        title="سلام زهرا، امروز کلینیک آماده است"
        subtitle={`${toFa(s.todayTotal)} جلسه برای امروز ثبت شده و ${toFa(s.openFollowUps)} پیگیری باز در انتظار رسیدگی است.`}
        actions={
          <>
            <Link href="/reports">
              <Button variant="secondary">گزارش امروز</Button>
            </Link>
            <Link href="/today">
              <Button icon={Sun}>جلسات امروز</Button>
            </Link>
          </>
        }
      />

      {/* Stat cards */}
      <Stagger className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          label="جلسات امروز"
          value={s.todayTotal}
          unit="جلسه"
          icon={CalendarCheck}
          tone="brand"
          caption={`${toFa(s.completed)} تکمیل‌شده · ${toFa(s.scheduled)} پیش‌رو`}
          spark={[6, 8, 7, 9, 8, 11, 10, s.todayTotal]}
          href="/today"
        />
        <StatCard
          label="مراجعین فعال"
          value={s.activePatients}
          unit="نفر"
          icon={Users}
          tone="info"
          trend={{ value: "٪۸", dir: "up", good: true }}
          caption="نسبت به ماه گذشته"
          href="/patients"
        />
        <StatCard
          label="نیازمند توجه فوری"
          value={s.overdueFollowUps + s.highRisk}
          unit="مورد"
          icon={AlertTriangle}
          tone="danger"
          caption={`${toFa(s.highRisk)} مراجع پرخطر · ${toFa(s.overdueFollowUps)} پیگیری معوق`}
          href="/followups"
        />
        <StatCard
          label="مشاوران حاضر"
          value={s.consultantsOnDuty}
          unit="مشاور"
          icon={Stethoscope}
          tone="positive"
          caption={`از مجموع ${toFa(consultants.length)} مشاور`}
          href="/consultants"
        />
      </Stagger>

      {/* Main grid */}
      <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Main column */}
        <div className="flex flex-col gap-6 lg:col-span-2">
          <Panel
            eyebrow="برنامه امروز"
            title="جلسات امروز"
            action={
              <Link
                href="/today"
                className="inline-flex items-center gap-1 text-xs font-semibold text-brand-600 hover:text-brand-700"
              >
                مشاهده همه
                <ArrowLeft className="h-3.5 w-3.5" strokeWidth={2.2} />
              </Link>
            }
            contentClassName="pt-3"
          >
            <div className="mb-3">
              <Meter
                value={s.completed}
                max={s.todayTotal}
                color="#2C5545"
                label="پیشرفت روز"
                caption={`${toFa(s.completed)} از ${toFa(s.todayTotal)} جلسه`}
              />
            </div>
            <Stagger className="flex flex-col divide-y divide-line">
              {today.slice(0, 6).map((sess) => (
                <Rise key={sess.id} as="div">
                  <SessionRow session={sess} />
                </Rise>
              ))}
            </Stagger>
          </Panel>

          <Panel
            eyebrow="نیازمند رسیدگی"
            title="پیگیری‌های فوری"
            action={
              <Link
                href="/followups"
                className="inline-flex items-center gap-1 text-xs font-semibold text-brand-600 hover:text-brand-700"
              >
                همه پیگیری‌ها
                <ArrowLeft className="h-3.5 w-3.5" strokeWidth={2.2} />
              </Link>
            }
          >
            <Stagger className="grid grid-cols-1 gap-3 md:grid-cols-2">
              {alerts.slice(0, 4).map((f) => (
                <FollowUpItem key={f.id} followUp={f} />
              ))}
            </Stagger>
          </Panel>
        </div>

        {/* Side column */}
        <div className="flex flex-col gap-6">
          <Panel eyebrow="جمع‌بندی" title="وضعیت جلسات امروز">
            <Donut
              data={statusSegments}
              centerValue={String(today.length)}
              centerLabel="جلسه امروز"
              size={168}
            />
            <div className="mt-5">
              <DonutLegend data={statusSegments} />
            </div>
          </Panel>

          <Panel
            eyebrow="ظرفیت هفته"
            title="بار کاری مشاوران"
            action={
              <Link
                href="/consultants"
                className="text-xs font-semibold text-brand-600 hover:text-brand-700"
              >
                جزئیات
              </Link>
            }
          >
            <ul className="flex flex-col gap-4">
              {workloadTop.map((c) => {
                const load = pct(c.weeklyBooked, c.weeklyCapacity);
                const color = load >= 90 ? "#A6514A" : load >= 70 ? "#B07E33" : "#2C5545";
                return (
                  <li key={c.id} className="flex items-center gap-3">
                    <Avatar initials={c.initials} size="sm" />
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-2">
                        <span className="truncate text-xs font-medium text-ink">
                          {c.name}
                        </span>
                        <span className="tnum text-2xs font-semibold text-ink-soft">
                          {toFa(load)}٪
                        </span>
                      </div>
                      <div className="mt-1.5">
                        <Meter value={c.weeklyBooked} max={c.weeklyCapacity} color={color} />
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
          </Panel>

          <Panel
            eyebrow="روزهای پیش‌رو"
            title="جلسات پیش‌رو"
            action={
              <Link
                href="/calendar"
                className="text-xs font-semibold text-brand-600 hover:text-brand-700"
              >
                تقویم
              </Link>
            }
            contentClassName="pt-2"
          >
            <div className="flex flex-col divide-y divide-line">
              {upcoming.map((sess) => (
                <div key={sess.id} className="flex items-center gap-3 py-2.5">
                  <div className="flex w-11 shrink-0 flex-col items-center rounded-lg bg-surface-2 py-1">
                    <span className="tnum text-sm font-semibold text-ink">
                      {toFa(sess.date.jd)}
                    </span>
                    <span className="text-[0.6rem] text-ink-muted">تیر</span>
                  </div>
                  <div className="min-w-0 flex-1">
                    <SessionRow session={sess} />
                  </div>
                </div>
              ))}
            </div>
          </Panel>

          {priority.length > 0 && (
            <Panel eyebrow="در اولویت" title="مراجعین پرخطر">
              <ul className="flex flex-col gap-2">
                {priority.map((p) => (
                  <li key={p.id}>
                    <Link
                      href={`/patients/${p.id}`}
                      className="flex items-center gap-3 rounded-xl px-2 py-2 transition-colors hover:bg-surface-2"
                    >
                      <Avatar initials={p.initials} tone="patient" size="sm" />
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-sm font-medium text-ink">
                          {p.name}
                        </p>
                        <p className="truncate text-2xs text-ink-muted">
                          {p.category}
                        </p>
                      </div>
                      <RiskBadge level={p.signals.risk} />
                    </Link>
                  </li>
                ))}
              </ul>
              <Link
                href="/patients"
                className="mt-3 flex items-center justify-center gap-1 rounded-xl bg-surface-2 py-2 text-xs font-semibold text-brand-600 transition-colors hover:bg-brand-50"
              >
                <BellRing className="h-3.5 w-3.5" />
                مدیریت مراجعین
              </Link>
            </Panel>
          )}
        </div>
      </div>
    </div>
  );
}
