"use client";

import Link from "next/link";
import {
  Users,
  CalendarCheck,
  CheckCircle2,
  Award,
  Clock,
  CalendarPlus,
  CalendarX2,
} from "lucide-react";
import { toFa, pct } from "@/lib/utils";
import {
  consultantById,
  patientsForConsultant,
  sessionsForConsultantToday,
} from "@/lib/data";
import { PageHeader } from "@/components/ui/page-header";
import { Panel } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Avatar } from "@/components/ui/avatar";
import { AvailabilityBadge, Tag } from "@/components/ui/badge";
import { Meter } from "@/components/ui/meter";
import { Stagger } from "@/components/ui/motion";
import { SessionRow } from "@/components/session-card";
import { PatientCard } from "@/components/patient-card";
import { EmptyState } from "@/components/ui/empty-state";

export function ConsultantDetail({ consultantId }: { consultantId: string }) {
  const consultant = consultantById(consultantId)!;
  const myPatients = patientsForConsultant(consultantId);
  const today = sessionsForConsultantToday(consultantId);
  const load = pct(consultant.weeklyBooked, consultant.weeklyCapacity);
  const loadColor = load >= 90 ? "#A6514A" : load >= 70 ? "#B07E33" : "#2C5545";

  const tiles = [
    { icon: Users, value: consultant.activePatients, label: "مراجع فعال" },
    { icon: CalendarCheck, value: consultant.todaySessions, label: "جلسه امروز" },
    { icon: CheckCircle2, value: consultant.completedThisMonth, label: "تکمیل این ماه" },
    { icon: Award, value: consultant.yearsExperience, label: "سال تجربه" },
  ];

  return (
    <div>
      <PageHeader
        back={{ href: "/consultants", label: "بازگشت به فهرست مشاوران" }}
        eyebrow={consultant.title}
        title={consultant.name}
        subtitle={consultant.availabilityNote}
        actions={
          <Link href="/calendar">
            <Button icon={CalendarPlus}>رزرو جلسه</Button>
          </Link>
        }
      />

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Profile hero */}
        <Panel className="lg:col-span-2" contentClassName="p-6">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-start">
            <Avatar initials={consultant.initials} size="xl" />
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-2">
                <h2 className="font-display text-xl font-semibold text-ink">
                  {consultant.name}
                </h2>
                <AvailabilityBadge availability={consultant.availability} />
              </div>
              <p className="mt-1 text-sm text-ink-muted">{consultant.title}</p>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {consultant.specialties.map((s) => (
                  <Tag key={s}>{s}</Tag>
                ))}
              </div>
              <div className="mt-4 flex items-center gap-2 text-xs text-ink-soft">
                <Clock className="h-3.5 w-3.5 text-ink-muted" />
                {consultant.availabilityNote}
              </div>
            </div>
          </div>

          <div className="mt-5 grid grid-cols-2 gap-3 border-t border-line pt-5 sm:grid-cols-4">
            {tiles.map((t) => (
              <div
                key={t.label}
                className="flex flex-col items-center gap-1 rounded-xl bg-surface-2/60 px-2 py-3 text-center"
              >
                <t.icon className="h-4 w-4 text-brand-500" strokeWidth={1.9} />
                <span className="tnum text-lg font-semibold text-ink">
                  {toFa(t.value)}
                </span>
                <span className="text-[0.62rem] leading-tight text-ink-muted">
                  {t.label}
                </span>
              </div>
            ))}
          </div>
        </Panel>

        {/* Workload + performance */}
        <Panel eyebrow="ظرفیت و عملکرد" title="بار کاری هفته">
          <div className="space-y-4">
            <Meter
              value={consultant.weeklyBooked}
              max={consultant.weeklyCapacity}
              color={loadColor}
              label="جلسات رزروشده"
              caption={`${toFa(load)}٪`}
              showFraction
            />
            <Meter
              value={consultant.performance}
              color="#5E9487"
              label="رضایت مراجعین"
              caption={`${toFa(consultant.performance)}٪`}
            />
            <div className="rounded-xl bg-surface-2/60 p-3 text-xs leading-relaxed text-ink-muted">
              این مشاور {toFa(consultant.weeklyBooked)} جلسه از ظرفیت{" "}
              {toFa(consultant.weeklyCapacity)} جلسه‌ای این هفته را تکمیل کرده است.
            </div>
          </div>
        </Panel>
      </div>

      {/* Today's sessions */}
      <div className="mt-6">
        <Panel eyebrow="برنامه امروز" title="جلسات امروز این مشاور">
          {today.length > 0 ? (
            <div className="flex flex-col divide-y divide-line">
              {today.map((s) => (
                <SessionRow key={s.id} session={s} />
              ))}
            </div>
          ) : (
            <EmptyState
              icon={CalendarX2}
              title="جلسه‌ای برای امروز نیست"
              description="این مشاور امروز جلسه‌ای در تقویم ندارد."
            />
          )}
        </Panel>
      </div>

      {/* Assigned patients */}
      <div className="mt-6">
        <div className="mb-3 flex items-center justify-between">
          <h2 className="font-display text-lg font-semibold text-ink">
            مراجعین این مشاور
          </h2>
          <span className="rounded-lg bg-surface-2 px-2.5 py-1 text-2xs font-medium text-ink-muted">
            {toFa(myPatients.length)} مراجع
          </span>
        </div>
        <Stagger className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {myPatients.map((p) => (
            <PatientCard key={p.id} patient={p} />
          ))}
        </Stagger>
      </div>
    </div>
  );
}
