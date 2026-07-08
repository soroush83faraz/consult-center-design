"use client";

import Link from "next/link";
import { toFa, cn } from "@/lib/utils";
import { getPatient } from "@/lib/data";
import type { Session } from "@/lib/types";

const STATUS_HEX: Record<Session["status"], string> = {
  scheduled: "#4C6F7C",
  completed: "#3F7256",
  cancelled: "#9E524C",
  noshow: "#B07E33",
  rescheduled: "#6E5C86",
};

export function SessionChip({
  session,
  compact = false,
}: {
  session: Session;
  compact?: boolean;
}) {
  const patient = getPatient(session.patientId);
  const struck = session.status === "cancelled" || session.status === "noshow";
  return (
    <Link
      href={`/sessions/${session.id}`}
      className={cn(
        "group flex items-center gap-1.5 rounded-lg border border-line bg-surface px-1.5 py-1 transition-colors hover:border-brand-200 hover:bg-brand-50",
        compact ? "text-[0.6rem]" : "text-2xs",
      )}
      title={`${patient?.name} — ${toFa(session.time)}`}
    >
      <span
        className="h-2 w-2 shrink-0 rounded-full"
        style={{ backgroundColor: STATUS_HEX[session.status] }}
      />
      <span className="tnum shrink-0 font-semibold text-ink-soft">
        {toFa(session.time)}
      </span>
      <span
        className={cn(
          "truncate text-ink",
          struck && "text-ink-muted line-through decoration-ink-faint",
        )}
      >
        {patient?.name}
      </span>
    </Link>
  );
}
