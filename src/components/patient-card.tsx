"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { BellRing, ArrowLeft } from "lucide-react";
import { toFa, cn } from "@/lib/utils";
import { getConsultant } from "@/lib/data";
import type { Patient } from "@/lib/types";
import { Avatar } from "@/components/ui/avatar";
import { RiskBadge, PatientStatusBadge, Tag } from "@/components/ui/badge";
import { SignalBars } from "@/components/ui/signal";

function genderLabel(g: Patient["gender"]) {
  return g === "female" ? "خانم" : "آقا";
}

export function PatientCard({ patient }: { patient: Patient }) {
  const consultant = getConsultant(patient.consultantId);
  return (
    <motion.article
      variants={{
        hidden: { opacity: 0, y: 12 },
        show: { opacity: 1, y: 0, transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] } },
      }}
      whileHover={{ y: -3 }}
      className="group relative flex h-full flex-col rounded-2xl border border-line bg-surface p-5 shadow-card transition-shadow duration-300 hover:shadow-raised"
    >
      <div className="flex items-start gap-3">
        <Avatar initials={patient.initials} tone="patient" size="md" />
        <div className="min-w-0 flex-1">
          <Link
            href={`/patients/${patient.id}`}
            className="block truncate font-semibold text-ink transition-colors hover:text-brand-600"
          >
            {patient.name}
          </Link>
          <p className="mt-0.5 text-2xs text-ink-muted">
            {toFa(patient.age)} ساله · {genderLabel(patient.gender)}
          </p>
        </div>
        <RiskBadge level={patient.signals.risk} />
      </div>

      <div className="mt-3 flex flex-wrap items-center gap-1.5">
        <Tag tone="brand">{patient.category}</Tag>
        <PatientStatusBadge status={patient.status} />
        {patient.needsFollowUp && (
          <span className="inline-flex items-center gap-1 rounded-lg bg-risk-medium-bg px-2 py-0.5 text-2xs font-medium text-risk-medium">
            <BellRing className="h-3 w-3" />
            نیازمند پیگیری
          </span>
        )}
      </div>

      <p className="mt-3 line-clamp-1 text-xs text-ink-muted">
        {patient.reasonForVisit}
      </p>

      <div className="mt-4 rounded-xl bg-surface-2/70 p-3">
        <SignalBars signals={patient.signals} size="sm" />
      </div>

      <div className="mt-4 flex items-center justify-between border-t border-line pt-3">
        <span className="inline-flex items-center gap-1.5 text-2xs text-ink-muted">
          <Avatar initials={consultant?.initials ?? ""} size="xs" />
          {consultant?.name}
        </span>
        <Link
          href={`/patients/${patient.id}`}
          className="inline-flex items-center gap-1 text-xs font-semibold text-brand-600 opacity-0 transition-opacity group-hover:opacity-100"
        >
          پرونده
          <ArrowLeft className="h-3.5 w-3.5" strokeWidth={2.2} />
        </Link>
      </div>
    </motion.article>
  );
}

/** Table-style row for the dense patient list. */
export function PatientRow({ patient }: { patient: Patient }) {
  const consultant = getConsultant(patient.consultantId);
  return (
    <Link
      href={`/patients/${patient.id}`}
      className="group grid grid-cols-12 items-center gap-3 rounded-xl border border-transparent px-3 py-3 transition-colors hover:border-line hover:bg-surface-2"
    >
      <div className="col-span-6 flex items-center gap-3 sm:col-span-4">
        <Avatar initials={patient.initials} tone="patient" size="sm" />
        <div className="min-w-0">
          <p className="truncate text-sm font-medium text-ink group-hover:text-brand-600">
            {patient.name}
          </p>
          <p className="truncate text-2xs text-ink-muted">
            {toFa(patient.age)} ساله · {patient.category}
          </p>
        </div>
      </div>
      <div className="col-span-3 hidden text-xs text-ink-soft sm:block">
        {consultant?.name}
      </div>
      <div className="col-span-3 hidden sm:block">
        <PatientStatusBadge status={patient.status} />
      </div>
      <div className="col-span-6 flex items-center justify-end gap-2 sm:col-span-2">
        {patient.needsFollowUp && (
          <BellRing className="h-3.5 w-3.5 text-risk-medium" />
        )}
        <RiskBadge level={patient.signals.risk} />
      </div>
    </Link>
  );
}

export { genderLabel };
