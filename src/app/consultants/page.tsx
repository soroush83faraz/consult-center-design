"use client";

import { Stethoscope, Users, CalendarCheck, UserPlus } from "lucide-react";
import { toFa } from "@/lib/utils";
import { consultants, patients } from "@/lib/data";
import { PageHeader } from "@/components/ui/page-header";
import { Button } from "@/components/ui/button";
import { Stagger } from "@/components/ui/motion";
import { ConsultantCard } from "@/components/consultant-card";

export default function ConsultantsPage() {
  const onDuty = consultants.filter((c) => c.availability !== "leave").length;
  const todaySessions = consultants.reduce((s, c) => s + c.todaySessions, 0);
  const activePatients = patients.filter((p) => p.status === "active").length;

  const summary = [
    { icon: Stethoscope, label: "مشاور", value: consultants.length, sub: `${toFa(onDuty)} نفر حاضر` },
    { icon: Users, label: "مراجع فعال", value: activePatients, sub: "زیر نظر تیم درمان" },
    { icon: CalendarCheck, label: "جلسه امروز", value: todaySessions, sub: "روی تقویم تیم" },
  ];

  return (
    <div>
      <PageHeader
        eyebrow="تیم درمان"
        title="مشاوران"
        subtitle="نمای کلی از تیم درمان کلینیک، بار کاری، در دسترس بودن و عملکرد هر مشاور."
        actions={<Button icon={UserPlus}>افزودن مشاور</Button>}
      />

      <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
        {summary.map((s) => (
          <div
            key={s.label}
            className="flex items-center gap-4 rounded-2xl border border-line bg-surface p-4 shadow-card"
          >
            <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-brand-50 text-brand-600">
              <s.icon className="h-5 w-5" strokeWidth={1.9} />
            </span>
            <div>
              <p className="tnum font-display text-2xl font-semibold text-ink">
                {toFa(s.value)}
              </p>
              <p className="text-2xs text-ink-muted">
                {s.label} · {s.sub}
              </p>
            </div>
          </div>
        ))}
      </div>

      <Stagger className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {consultants.map((c) => (
          <ConsultantCard key={c.id} consultant={c} />
        ))}
      </Stagger>
    </div>
  );
}
