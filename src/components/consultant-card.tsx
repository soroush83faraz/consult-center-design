"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Users, CalendarCheck, CheckCircle2 } from "lucide-react";
import { toFa, pct } from "@/lib/utils";
import type { Consultant } from "@/lib/types";
import { Avatar } from "@/components/ui/avatar";
import { AvailabilityBadge, Tag } from "@/components/ui/badge";
import { Meter } from "@/components/ui/meter";

function MiniStat({
  icon: Icon,
  value,
  label,
}: {
  icon: typeof Users;
  value: number;
  label: string;
}) {
  return (
    <div className="flex flex-col items-center gap-1 rounded-xl bg-surface-2/70 px-2 py-2.5 text-center">
      <Icon className="h-4 w-4 text-brand-500" strokeWidth={1.9} />
      <span className="tnum text-base font-semibold text-ink">{toFa(value)}</span>
      <span className="text-[0.62rem] leading-tight text-ink-muted">{label}</span>
    </div>
  );
}

export function ConsultantCard({ consultant }: { consultant: Consultant }) {
  const load = pct(consultant.weeklyBooked, consultant.weeklyCapacity);
  const loadColor =
    load >= 90 ? "#A6514A" : load >= 70 ? "#B07E33" : "#2C5545";

  return (
    <motion.article
      variants={{
        hidden: { opacity: 0, y: 12 },
        show: { opacity: 1, y: 0, transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] } },
      }}
      whileHover={{ y: -3 }}
      className="flex h-full flex-col rounded-2xl border border-line bg-surface p-5 shadow-card transition-shadow duration-300 hover:shadow-raised"
    >
      <div className="flex items-start gap-3">
        <Avatar initials={consultant.initials} size="lg" />
        <div className="min-w-0 flex-1">
          <Link
            href={`/consultants/${consultant.id}`}
            className="block truncate font-semibold text-ink transition-colors hover:text-brand-600"
          >
            {consultant.name}
          </Link>
          <p className="mt-0.5 text-xs text-ink-muted">{consultant.title}</p>
          <div className="mt-2">
            <AvailabilityBadge availability={consultant.availability} />
          </div>
        </div>
      </div>

      <div className="mt-3 flex flex-wrap gap-1.5">
        {consultant.specialties.slice(0, 3).map((s) => (
          <Tag key={s}>{s}</Tag>
        ))}
      </div>

      <div className="mt-4 grid grid-cols-3 gap-2">
        <MiniStat icon={Users} value={consultant.activePatients} label="مراجع فعال" />
        <MiniStat
          icon={CalendarCheck}
          value={consultant.todaySessions}
          label="جلسه امروز"
        />
        <MiniStat
          icon={CheckCircle2}
          value={consultant.completedThisMonth}
          label="تکمیل این ماه"
        />
      </div>

      <div className="mt-4 space-y-3 border-t border-line pt-4">
        <Meter
          value={consultant.weeklyBooked}
          max={consultant.weeklyCapacity}
          color={loadColor}
          label="بار کاری هفته"
          caption={`${toFa(load)}٪`}
        />
        <Meter
          value={consultant.performance}
          color="#5E9487"
          label="رضایت مراجعین"
          caption={`${toFa(consultant.performance)}٪`}
        />
      </div>
    </motion.article>
  );
}
