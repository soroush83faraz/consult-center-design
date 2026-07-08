"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Clock, CalendarClock, Check } from "lucide-react";
import { cn } from "@/lib/utils";
import { getPatient, getConsultant } from "@/lib/data";
import type { FollowUp } from "@/lib/types";
import { Avatar } from "@/components/ui/avatar";
import { PriorityBadge, FollowUpStatusBadge } from "@/components/ui/badge";

const ACCENT: Record<FollowUp["priority"], string> = {
  high: "#A6514A",
  medium: "#B07E33",
  low: "#4C6F7C",
};

export function FollowUpItem({ followUp }: { followUp: FollowUp }) {
  const patient = getPatient(followUp.patientId);
  const consultant = getConsultant(followUp.consultantId);
  const done = followUp.status === "done";

  return (
    <motion.article
      variants={{
        hidden: { opacity: 0, y: 10 },
        show: { opacity: 1, y: 0, transition: { duration: 0.4, ease: [0.22, 1, 0.36, 1] } },
      }}
      className={cn(
        "relative overflow-hidden rounded-2xl border border-line bg-surface p-4 shadow-card transition-shadow hover:shadow-raised",
        done && "opacity-70",
      )}
    >
      <span
        className="absolute inset-y-0 right-0 w-1"
        style={{ backgroundColor: done ? "#B9C2BA" : ACCENT[followUp.priority] }}
      />
      <div className="flex items-start gap-3 pr-2">
        <span
          className={cn(
            "mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-xl",
            done ? "bg-surface-2 text-ink-muted" : "bg-brand-50 text-brand-600",
          )}
        >
          {done ? (
            <Check className="h-4 w-4" strokeWidth={2.4} />
          ) : (
            <CalendarClock className="h-4 w-4" strokeWidth={1.9} />
          )}
        </span>

        <div className="min-w-0 flex-1">
          <div className="flex items-start justify-between gap-2">
            <h3
              className={cn(
                "text-sm font-semibold text-ink",
                done && "line-through decoration-ink-faint",
              )}
            >
              {followUp.title}
            </h3>
            <div className="flex shrink-0 items-center gap-1.5">
              {!done && <PriorityBadge priority={followUp.priority} />}
              <FollowUpStatusBadge status={followUp.status} />
            </div>
          </div>

          <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-ink-muted">
            {followUp.reason}
          </p>

          <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1.5 text-2xs text-ink-muted">
            <Link
              href={`/patients/${patient?.id}`}
              className="inline-flex items-center gap-1.5 font-medium text-ink-soft transition-colors hover:text-brand-600"
            >
              <Avatar initials={patient?.initials ?? ""} tone="patient" size="xs" />
              {patient?.name}
            </Link>
            <span className="inline-flex items-center gap-1">
              <Avatar initials={consultant?.initials ?? ""} size="xs" />
              {consultant?.name}
            </span>
            <span
              className={cn(
                "inline-flex items-center gap-1",
                followUp.status === "overdue" && "font-semibold text-risk-high",
              )}
            >
              <Clock className="h-3 w-3" />
              {followUp.dueLabel}
            </span>
          </div>
        </div>
      </div>
    </motion.article>
  );
}
