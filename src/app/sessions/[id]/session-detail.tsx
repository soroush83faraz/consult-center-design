"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  Clock,
  MapPin,
  Video,
  FileText,
  Paperclip,
  CheckCircle2,
  XCircle,
  CalendarClock,
  Phone,
  BellRing,
  CircleAlert,
  Download,
} from "lucide-react";
import { cn, toFa } from "@/lib/utils";
import { sessionById, getSessionParties } from "@/lib/data";
import {
  SESSION_TYPE,
  SESSION_STATUS,
  WEEKDAYS,
  JALALI_MONTHS,
  TODAY,
} from "@/lib/constants";
import type { SessionStatus } from "@/lib/types";
import { PageHeader } from "@/components/ui/page-header";
import { Panel, Field } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Avatar } from "@/components/ui/avatar";
import { StatusBadge, RiskBadge } from "@/components/ui/badge";
import { RatingStars } from "@/components/ui/rating";
import { SignalBars, WellbeingRing } from "@/components/ui/signal";
import { EmptyState } from "@/components/ui/empty-state";

export function SessionDetail({ sessionId }: { sessionId: string }) {
  const session = sessionById(sessionId)!;
  const { patient, consultant } = getSessionParties(session);
  const [status, setStatus] = useState<SessionStatus>(session.status);
  const [toast, setToast] = useState<string | null>(null);

  function updateStatus(next: SessionStatus, message: string) {
    setStatus(next);
    setToast(message);
    window.setTimeout(() => setToast(null), 2600);
  }

  const isCompleted = status === "completed";
  const type = SESSION_TYPE[session.type].label;
  const dateFull = `${WEEKDAYS[session.date.weekday]} ${toFa(session.date.jd)} ${JALALI_MONTHS[session.date.jm - 1]} ${toFa(session.date.jy)}`;

  return (
    <div>
      <PageHeader
        back={{ href: "/today", label: "بازگشت به جلسات امروز" }}
        eyebrow={`${dateFull} · ${toFa(session.time)}`}
        title={`جلسه ${type} با ${patient?.name}`}
        subtitle={`مشاور: ${consultant?.name} · مدت جلسه ${toFa(session.durationMin)} دقیقه`}
        actions={<StatusBadge status={status} />}
      />

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Main */}
        <div className="flex flex-col gap-6 lg:col-span-2">
          <Panel eyebrow="شرح جلسه" title="موضوع و محتوای جلسه">
            <p className="text-sm leading-7 text-ink-soft">{session.description}</p>
          </Panel>

          <Panel eyebrow="یادداشت مشاور" title="مشاهدات و برنامه ادامه درمان">
            {isCompleted && session.notes ? (
              <p className="rounded-xl bg-surface-2/60 p-4 text-sm leading-7 text-ink-soft">
                {session.notes}
              </p>
            ) : (
              <EmptyState
                icon={FileText}
                title="هنوز یادداشتی ثبت نشده است"
                description="پس از برگزاری جلسه، مشاهدات بالینی و برنامه ادامه درمان در این بخش ثبت می‌شود."
              />
            )}
          </Panel>

          {/* Clinical evaluation — multiple signals */}
          <Panel eyebrow="نمای بالینی" title="ارزیابی چندبُعدی جلسه">
            {isCompleted && session.signals ? (
              <div className="grid grid-cols-1 items-center gap-6 sm:grid-cols-[auto_1fr]">
                <div className="flex flex-col items-center gap-3">
                  <WellbeingRing signals={session.signals} size={140} />
                  {session.rating && (
                    <div className="text-center">
                      <p className="mb-1 text-2xs text-ink-muted">ارزیابی کلی مشاور</p>
                      <RatingStars value={session.rating} showValue />
                    </div>
                  )}
                </div>
                <div className="rounded-2xl bg-surface-2/50 p-5">
                  <SignalBars signals={session.signals} />
                  <p className="mt-4 border-t border-line pt-3 text-2xs leading-relaxed text-ink-muted">
                    شاخص بهبودی از ترکیب خلق، تعامل و پیشرفت به‌سمت اهداف درمانی
                    محاسبه می‌شود و رنگ آن بر اساس سطح ریسک تعیین می‌گردد.
                  </p>
                </div>
              </div>
            ) : (
              <EmptyState
                icon={CircleAlert}
                title="ارزیابی پس از جلسه تکمیل می‌شود"
                description="نمره خلق، سطح تعامل، میزان پیشرفت و سطح ریسک پس از برگزاری جلسه توسط مشاور ثبت خواهد شد."
              />
            )}
          </Panel>

          {/* Attachments */}
          <Panel eyebrow="مستندات" title="پیوست‌ها و اسناد">
            {session.attachments.length > 0 ? (
              <ul className="flex flex-col gap-2">
                {session.attachments.map((a) => (
                  <li
                    key={a.id}
                    className="flex items-center gap-3 rounded-xl border border-line px-3 py-2.5 transition-colors hover:bg-surface-2"
                  >
                    <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-brand-50 text-brand-600">
                      <Paperclip className="h-4 w-4" />
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-medium text-ink">{a.title}</p>
                      <p className="text-2xs text-ink-muted">{a.size}</p>
                    </div>
                    <button className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-ink-muted transition-colors hover:bg-surface-2 hover:text-brand-600">
                      <Download className="h-4 w-4" />
                    </button>
                  </li>
                ))}
              </ul>
            ) : (
              <EmptyState
                icon={Paperclip}
                title="پیوستی برای این جلسه ثبت نشده"
                description="فایل‌های ارزیابی، فرم‌ها و مستندات مرتبط با این جلسه در این بخش نمایش داده می‌شوند."
              />
            )}
          </Panel>
        </div>

        {/* Side */}
        <div className="flex flex-col gap-6">
          {/* Status controls */}
          <Panel eyebrow="مدیریت جلسه" title="وضعیت جلسه">
            <div className="flex flex-col gap-2">
              <Button
                variant={status === "completed" ? "soft" : "primary"}
                icon={CheckCircle2}
                className="justify-start"
                onClick={() => updateStatus("completed", "جلسه تکمیل‌شده ثبت شد")}
                disabled={status === "completed"}
              >
                ثبت به‌عنوان تکمیل‌شده
              </Button>
              <Button
                variant="secondary"
                icon={CalendarClock}
                className="justify-start"
                onClick={() => updateStatus("rescheduled", "جلسه برای زمان‌بندی مجدد علامت خورد")}
              >
                زمان‌بندی مجدد
              </Button>
              <Button
                variant="destructive"
                icon={XCircle}
                className="justify-start"
                onClick={() => updateStatus("cancelled", "جلسه لغو شد")}
              >
                لغو جلسه
              </Button>
            </div>
          </Panel>

          {/* Patient */}
          <Panel eyebrow="مراجع" title="اطلاعات مراجع">
            <Link
              href={`/patients/${patient?.id}`}
              className="flex items-center gap-3 rounded-xl p-1 transition-colors hover:bg-surface-2"
            >
              <Avatar initials={patient?.initials ?? ""} tone="patient" size="md" />
              <div className="min-w-0 flex-1">
                <p className="truncate font-semibold text-ink">{patient?.name}</p>
                <p className="text-2xs text-ink-muted">
                  {toFa(patient?.age ?? 0)} ساله · {patient?.category}
                </p>
              </div>
              {patient && <RiskBadge level={patient.signals.risk} />}
            </Link>
            <div className="mt-3 flex gap-2">
              <Link href={`/patients/${patient?.id}`} className="flex-1">
                <Button variant="secondary" size="sm" className="w-full">
                  پرونده مراجع
                </Button>
              </Link>
              {patient && (
                <a href={`tel:${patient.phone.replace(/\s/g, "")}`}>
                  <Button variant="ghost" size="sm" icon={Phone} className="border border-line">
                    تماس
                  </Button>
                </a>
              )}
            </div>
          </Panel>

          {/* Facts */}
          <Panel eyebrow="مشخصات" title="جزئیات جلسه">
            <dl className="grid grid-cols-2 gap-4">
              <Field label="تاریخ">{`${toFa(session.date.jd)} ${JALALI_MONTHS[session.date.jm - 1]}`}</Field>
              <Field label="ساعت">
                <span className="tnum inline-flex items-center gap-1">
                  <Clock className="h-3.5 w-3.5 text-ink-muted" />
                  {toFa(session.time)}
                </span>
              </Field>
              <Field label="نوع جلسه">{type}</Field>
              <Field label="مدت">{toFa(session.durationMin)} دقیقه</Field>
              <Field label="محل برگزاری">
                <span className="inline-flex items-center gap-1">
                  {session.type === "online" ? (
                    <Video className="h-3.5 w-3.5 text-ink-muted" />
                  ) : (
                    <MapPin className="h-3.5 w-3.5 text-ink-muted" />
                  )}
                  {session.room ?? "—"}
                </span>
              </Field>
              <Field label="مشاور">{consultant?.name}</Field>
            </dl>
          </Panel>

          {/* Follow-up */}
          {session.followUpRequired && (
            <div className="rounded-2xl border border-risk-medium/30 bg-risk-medium-bg/50 p-4">
              <div className="flex items-center gap-2">
                <BellRing className="h-4 w-4 text-risk-medium" />
                <h3 className="text-sm font-semibold text-ink">نیازمند پیگیری</h3>
              </div>
              {session.followUpNote && (
                <p className="mt-2 text-xs leading-relaxed text-ink-soft">
                  {session.followUpNote}
                </p>
              )}
              <Link href="/followups">
                <Button variant="secondary" size="sm" className="mt-3 w-full">
                  ثبت در پیگیری‌ها
                </Button>
              </Link>
            </div>
          )}
        </div>
      </div>

      {/* Toast */}
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 16 }}
            className="fixed bottom-6 left-1/2 z-50 flex -translate-x-1/2 items-center gap-2 rounded-xl bg-ink px-4 py-3 text-sm font-medium text-white shadow-panel"
          >
            <CheckCircle2 className="h-4 w-4 text-status-completed" />
            {toast}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
