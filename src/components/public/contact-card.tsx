"use client";

import { Phone, MessageCircle, Mail, MapPin, Clock } from "lucide-react";
import { clinicInfo } from "@/lib/data/clinic";

function Row({
  icon: Icon,
  label,
  value,
  href,
}: {
  icon: typeof Phone;
  label: string;
  value: string;
  href?: string;
}) {
  const inner = (
    <>
      <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-600">
        <Icon className="h-[1.15rem] w-[1.15rem]" strokeWidth={1.8} />
      </span>
      <span className="min-w-0">
        <span className="block text-2xs text-ink-muted">{label}</span>
        <span className="block truncate text-sm font-medium text-ink" dir={label === "ایمیل" ? "ltr" : undefined}>
          {value}
        </span>
      </span>
    </>
  );
  return href ? (
    <a href={href} className="flex items-center gap-3 rounded-xl p-1 transition-colors hover:bg-surface-2">
      {inner}
    </a>
  ) : (
    <div className="flex items-center gap-3 p-1">{inner}</div>
  );
}

export function ContactCard() {
  return (
    <div className="flex flex-col gap-6">
      <div className="rounded-2xl border border-line bg-surface p-5 shadow-card">
        <h3 className="text-base font-semibold text-ink">راه‌های ارتباط</h3>
        <div className="mt-4 flex flex-col gap-3">
          <Row icon={Phone} label="تلفن کلینیک" value={clinicInfo.phone} href={`tel:${clinicInfo.phone.replace(/\D/g, "")}`} />
          <Row icon={MessageCircle} label="واتس‌اپ" value={clinicInfo.whatsapp} />
          <Row icon={Mail} label="ایمیل" value={clinicInfo.email} href={`mailto:${clinicInfo.email}`} />
          <Row icon={MapPin} label="نشانی" value={clinicInfo.address} />
        </div>

        <div className="mt-4 border-t border-line pt-4">
          <div className="mb-2 flex items-center gap-2 text-2xs font-semibold text-ink-muted">
            <Clock className="h-3.5 w-3.5" />
            ساعات کاری
          </div>
          <ul className="flex flex-col gap-1.5">
            {clinicInfo.hours.map((h) => (
              <li key={h.days} className="flex items-center justify-between text-sm">
                <span className="text-ink-soft">{h.days}</span>
                <span className="tnum font-medium text-ink">{h.time}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Static location panel — clearly decorative, not a live map */}
      <div className="relative h-52 overflow-hidden rounded-2xl border border-line bg-surface-2 shadow-card">
        <svg className="absolute inset-0 h-full w-full text-line-strong" aria-hidden>
          <defs>
            <pattern id="streets" width="52" height="52" patternUnits="userSpaceOnUse">
              <path d="M0 26 H52 M26 0 V52" stroke="currentColor" strokeWidth="1" fill="none" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#streets)" opacity="0.5" />
          <path d="M0 150 C 160 120 220 40 480 70" stroke="#83A793" strokeWidth="6" fill="none" opacity="0.5" />
          <path d="M120 0 C 150 120 90 180 210 260" stroke="#83A793" strokeWidth="5" fill="none" opacity="0.4" />
        </svg>
        <div className="absolute left-1/2 top-1/2 flex -translate-x-1/2 -translate-y-1/2 flex-col items-center">
          <span className="relative flex h-4 w-4">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand/40" />
            <span className="relative inline-flex h-4 w-4 items-center justify-center rounded-full bg-brand ring-4 ring-surface">
              <MapPin className="h-2.5 w-2.5 text-white" strokeWidth={2.5} />
            </span>
          </span>
          <span className="mt-2 rounded-lg bg-surface/90 px-2.5 py-1 text-2xs font-medium text-ink shadow-card backdrop-blur">
            تهران، ولیعصر
          </span>
        </div>
        <span className="absolute bottom-2 left-3 text-[0.6rem] text-ink-faint">نمای تقریبی موقعیت</span>
      </div>
    </div>
  );
}
