"use client";

import Link from "next/link";
import {
  Phone,
  CalendarPlus,
  Target,
  ShieldAlert,
  FileText,
  Download,
  Contact,
  Activity,
} from "lucide-react";
import { toFa } from "@/lib/utils";
import { patientById, getConsultant, sessionsForPatient } from "@/lib/data";
import { SESSION_TYPE, JALALI_MONTHS } from "@/lib/constants";
import { PageHeader } from "@/components/ui/page-header";
import { Panel, Field } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Avatar } from "@/components/ui/avatar";
import {
  RiskBadge,
  PatientStatusBadge,
  Tag,
} from "@/components/ui/badge";
import { RatingStars } from "@/components/ui/rating";
import { SignalBars, WellbeingRing } from "@/components/ui/signal";
import { StatusBadge } from "@/components/ui/badge";
import { LineChart } from "@/components/charts/line-chart";
import { genderLabel } from "@/components/patient-card";

const STATUS_HEX: Record<string, string> = {
  scheduled: "#4C6F7C",
  completed: "#3F7256",
  cancelled: "#9E524C",
  noshow: "#B07E33",
  rescheduled: "#6E5C86",
};

export function PatientProfile({ patientId }: { patientId: string }) {
  const patient = patientById(patientId)!;
  const consultant = getConsultant(patient.consultantId);
  const history = sessionsForPatient(patientId);

  const progressLabels = patient.progressSeries.map((p) => p.label);

  return (
    <div>
      <PageHeader
        back={{ href: "/patients", label: "بازگشت به فهرست مراجعین" }}
        eyebrow={`پرونده مراجع · ${patient.category}`}
        title={patient.name}
        subtitle={`${toFa(patient.age)} ساله · ${genderLabel(patient.gender)} · آغاز درمان از ${patient.startedAt}`}
        actions={
          <>
            <a href={`tel:${patient.phone.replace(/\s/g, "")}`}>
              <Button variant="secondary" icon={Phone}>
                تماس
              </Button>
            </a>
            <Link href="/calendar">
              <Button icon={CalendarPlus}>جلسه جدید</Button>
            </Link>
          </>
        }
      />

      {/* Hero: clinical snapshot */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <Panel
          eyebrow="نمای بالینی"
          title="وضعیت کنونی مراجع"
          className="lg:col-span-2"
        >
          <div className="grid grid-cols-1 items-center gap-6 sm:grid-cols-[auto_1fr]">
            <div className="flex justify-center">
              <WellbeingRing signals={patient.signals} size={150} />
            </div>
            <div>
              <div className="mb-3 flex flex-wrap items-center gap-2">
                <PatientStatusBadge status={patient.status} />
                <RiskBadge level={patient.signals.risk} full />
                <Tag tone="brand">{patient.category}</Tag>
              </div>
              <div className="rounded-2xl bg-surface-2/50 p-4">
                <SignalBars signals={patient.signals} />
              </div>
              <p className="mt-3 text-xs leading-relaxed text-ink-muted">
                {patient.condition}
              </p>
            </div>
          </div>
        </Panel>

        {/* Assigned consultant + quick facts */}
        <div className="flex flex-col gap-6">
          <Panel eyebrow="مشاور مسئول" title="درمانگر">
            <Link
              href={`/consultants/${consultant?.id}`}
              className="flex items-center gap-3 rounded-xl p-1 transition-colors hover:bg-surface-2"
            >
              <Avatar initials={consultant?.initials ?? ""} size="md" />
              <div className="min-w-0">
                <p className="truncate font-semibold text-ink">{consultant?.name}</p>
                <p className="text-2xs text-ink-muted">{consultant?.title}</p>
              </div>
            </Link>
          </Panel>

          <Panel eyebrow="اطلاعات فردی" title="مشخصات">
            <dl className="grid grid-cols-2 gap-4">
              <Field label="سن">{toFa(patient.age)} سال</Field>
              <Field label="جنسیت">{genderLabel(patient.gender)}</Field>
              <Field label="شماره تماس">
                <span className="tnum">{patient.phone}</span>
              </Field>
              <Field label="آغاز درمان">{patient.startedAt}</Field>
              <Field label="تعداد جلسات">{toFa(patient.totalSessions)} جلسه</Field>
              <Field label="دسته درمانی">{patient.category}</Field>
            </dl>
          </Panel>
        </div>
      </div>

      {/* Main + side */}
      <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="flex flex-col gap-6 lg:col-span-2">
          <Panel eyebrow="شرح مراجع" title="دلیل مراجعه و شرح حال">
            <div className="mb-4 rounded-xl bg-brand-50/60 p-4">
              <p className="text-2xs font-semibold text-brand-700">دلیل مراجعه</p>
              <p className="mt-1 text-sm text-ink-soft">{patient.reasonForVisit}</p>
            </div>
            <p className="text-sm leading-7 text-ink-soft">{patient.description}</p>
          </Panel>

          <Panel eyebrow="برنامه درمان" title="اهداف درمانی">
            <ul className="flex flex-col gap-2.5">
              {patient.treatmentGoals.map((g, i) => (
                <li key={i} className="flex items-start gap-3">
                  <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand-50 text-brand-600">
                    <Target className="h-3 w-3" strokeWidth={2.2} />
                  </span>
                  <span className="text-sm leading-relaxed text-ink-soft">{g}</span>
                </li>
              ))}
            </ul>
          </Panel>

          <Panel eyebrow="روند پیشرفت" title="نمودار خلق و پیشرفت در طول درمان">
            <LineChart
              labels={progressLabels}
              domain={[0, 100]}
              series={[
                { name: "خلق", color: "#5E9487", data: patient.progressSeries.map((p) => p.mood) },
                { name: "پیشرفت", color: "#2C5545", data: patient.progressSeries.map((p) => p.progress) },
              ]}
              height={180}
            />
            <div className="mt-3 flex items-center gap-4 border-t border-line pt-3">
              <span className="inline-flex items-center gap-1.5 text-2xs text-ink-soft">
                <span className="h-2.5 w-2.5 rounded-[3px] bg-signal-mood" /> خلق
              </span>
              <span className="inline-flex items-center gap-1.5 text-2xs text-ink-soft">
                <span className="h-2.5 w-2.5 rounded-[3px] bg-signal-progress" /> پیشرفت
              </span>
              <span className="mr-auto inline-flex items-center gap-1 text-2xs text-status-completed">
                <Activity className="h-3.5 w-3.5" />
                روند صعودی پایدار
              </span>
            </div>
          </Panel>

          {/* Session history timeline */}
          <Panel eyebrow="تاریخچه" title="تاریخچه جلسات">
            <ol className="relative flex flex-col">
              <span className="absolute bottom-3 right-[0.7rem] top-3 w-px bg-line" />
              {history.map((s) => (
                <li key={s.id} className="relative flex gap-4 pb-5 last:pb-0">
                  <span
                    className="relative z-10 mt-1 h-3.5 w-3.5 shrink-0 rounded-full ring-4 ring-surface"
                    style={{ backgroundColor: STATUS_HEX[s.status] }}
                  />
                  <Link
                    href={`/sessions/${s.id}`}
                    className="min-w-0 flex-1 rounded-xl border border-transparent px-3 py-2 transition-colors hover:border-line hover:bg-surface-2"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="text-sm font-medium text-ink">
                        {toFa(s.date.jd)} {JALALI_MONTHS[s.date.jm - 1]} · {toFa(s.time)}
                      </span>
                      <StatusBadge status={s.status} />
                    </div>
                    <div className="mt-1 flex items-center justify-between gap-2">
                      <p className="line-clamp-1 text-2xs text-ink-muted">
                        {SESSION_TYPE[s.type].label} — {s.description}
                      </p>
                      {s.rating && <RatingStars value={s.rating} size={13} />}
                    </div>
                  </Link>
                </li>
              ))}
            </ol>
          </Panel>
        </div>

        {/* Side */}
        <div className="flex flex-col gap-6">
          {patient.riskFlags.length > 0 && (
            <div className="rounded-2xl border border-risk-high/25 bg-risk-high-bg/40 p-5">
              <div className="mb-3 flex items-center gap-2">
                <ShieldAlert className="h-4 w-4 text-risk-high" />
                <h2 className="text-[0.95rem] font-semibold text-ink">نشانه‌های هشدار</h2>
              </div>
              <ul className="flex flex-col gap-2">
                {patient.riskFlags.map((f, i) => (
                  <li key={i} className="flex items-center gap-2 text-sm text-ink-soft">
                    <span className="h-1.5 w-1.5 rounded-full bg-risk-high" />
                    {f}
                  </li>
                ))}
              </ul>
            </div>
          )}

          <Panel eyebrow="در مواقع ضروری" title="تماس اضطراری">
            <div className="flex items-center gap-3">
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-surface-2 text-ink-soft">
                <Contact className="h-5 w-5" />
              </span>
              <div className="min-w-0 flex-1">
                <p className="font-medium text-ink">{patient.emergencyContact.name}</p>
                <p className="text-2xs text-ink-muted">{patient.emergencyContact.relation}</p>
              </div>
            </div>
            <a href={`tel:${patient.emergencyContact.phone.replace(/\s/g, "")}`}>
              <Button variant="secondary" size="sm" icon={Phone} className="mt-3 w-full">
                <span className="tnum">{patient.emergencyContact.phone}</span>
              </Button>
            </a>
          </Panel>

          <Panel eyebrow="پرونده" title="مستندات">
            {patient.documents.length > 0 ? (
              <ul className="flex flex-col gap-2">
                {patient.documents.map((d) => (
                  <li
                    key={d.id}
                    className="flex items-center gap-3 rounded-xl border border-line px-3 py-2.5 transition-colors hover:bg-surface-2"
                  >
                    <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-brand-50 text-brand-600">
                      <FileText className="h-4 w-4" />
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-medium text-ink">{d.title}</p>
                      <p className="text-2xs text-ink-muted">{d.date} · {d.size}</p>
                    </div>
                    <button className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-ink-muted transition-colors hover:bg-surface-2 hover:text-brand-600">
                      <Download className="h-4 w-4" />
                    </button>
                  </li>
                ))}
              </ul>
            ) : (
              <div className="flex flex-col items-center gap-2 py-6 text-center">
                <FileText className="h-6 w-6 text-ink-faint" />
                <p className="text-xs text-ink-muted">
                  هنوز سندی برای این مراجع بارگذاری نشده است.
                </p>
              </div>
            )}
          </Panel>
        </div>
      </div>
    </div>
  );
}
