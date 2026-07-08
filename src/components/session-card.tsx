"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowLeft, Phone, Video, MapPin } from "lucide-react";
import { cn, toFa } from "@/lib/utils";
import { SESSION_STATUS, SESSION_TYPE } from "@/lib/constants";
import { getSessionParties } from "@/lib/data";
import type { Session } from "@/lib/types";
import { StatusBadge } from "@/components/ui/badge";
import { Avatar } from "@/components/ui/avatar";
import { SignalGlyph } from "@/components/ui/signal";

const STATUS_HEX: Record<Session["status"], string> = {
  scheduled: "#4C6F7C",
  completed: "#3F7256",
  cancelled: "#9E524C",
  noshow: "#B07E33",
  rescheduled: "#6E5C86",
};

function TimeBlock({ session }: { session: Session }) {
  return (
    <div className="flex w-14 shrink-0 flex-col items-center justify-center text-center">
      <span className="tnum font-display text-xl font-semibold leading-none text-ink">
        {toFa(session.time)}
      </span>
      <span className="mt-1 text-2xs text-ink-muted">
        {toFa(session.durationMin)} دقیقه
      </span>
    </div>
  );
}

/** Rich card for the Today page and session lists. */
export function SessionCard({ session }: { session: Session }) {
  const { patient, consultant } = getSessionParties(session);
  const type = SESSION_TYPE[session.type].label;
  const isOnline = session.type === "online";

  return (
    <motion.article
      variants={{
        hidden: { opacity: 0, y: 12 },
        show: { opacity: 1, y: 0, transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] } },
      }}
      whileHover={{ y: -2 }}
      className="group relative overflow-hidden rounded-2xl border border-line bg-surface p-4 shadow-card transition-shadow duration-300 hover:shadow-raised sm:p-5"
    >
      <span
        className="absolute inset-y-0 right-0 w-1"
        style={{ backgroundColor: STATUS_HEX[session.status] }}
      />
      <div className="flex gap-4 pr-2">
        <TimeBlock session={session} />
        <div className="w-px shrink-0 self-stretch bg-line" />

        <div className="min-w-0 flex-1">
          <div className="flex items-start justify-between gap-2">
            <Link
              href={`/patients/${patient?.id}`}
              className="truncate font-semibold text-ink transition-colors hover:text-brand-600"
            >
              {patient?.name}
            </Link>
            <StatusBadge status={session.status} />
          </div>

          <div className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-1 text-2xs text-ink-muted">
            <span className="inline-flex items-center gap-1">
              <Avatar initials={consultant?.initials ?? ""} size="xs" />
              {consultant?.name}
            </span>
            <span className="text-line-strong">·</span>
            <span className="inline-flex items-center gap-1">
              {isOnline ? (
                <Video className="h-3 w-3" />
              ) : (
                <MapPin className="h-3 w-3" />
              )}
              {type}
              {session.room ? ` · ${session.room}` : ""}
            </span>
          </div>

          <p className="mt-2.5 line-clamp-2 text-sm leading-relaxed text-ink-soft">
            {session.description}
          </p>

          <div className="mt-3.5 flex items-center gap-2">
            <Link
              href={`/sessions/${session.id}`}
              className="inline-flex items-center gap-1 rounded-lg bg-brand-50 px-3 py-1.5 text-xs font-semibold text-brand-700 transition-colors hover:bg-brand-100"
            >
              جزئیات جلسه
              <ArrowLeft className="h-3.5 w-3.5" strokeWidth={2.2} />
            </Link>
            {patient && (
              <a
                href={`tel:${patient.phone.replace(/\s/g, "")}`}
                className="inline-flex items-center gap-1 rounded-lg border border-line px-3 py-1.5 text-xs font-medium text-ink-soft transition-colors hover:bg-surface-2"
              >
                <Phone className="h-3.5 w-3.5" />
                تماس
              </a>
            )}
            {session.status === "completed" && session.signals && (
              <span className="mr-auto">
                <SignalGlyph signals={session.signals} />
              </span>
            )}
          </div>
        </div>
      </div>
    </motion.article>
  );
}

/** Compact row for dashboard timelines and upcoming lists. */
export function SessionRow({ session }: { session: Session }) {
  const { patient, consultant } = getSessionParties(session);
  return (
    <Link
      href={`/sessions/${session.id}`}
      className="group flex items-center gap-3 rounded-xl px-2.5 py-2.5 transition-colors hover:bg-surface-2"
    >
      <span
        className="h-9 w-1 shrink-0 rounded-full"
        style={{ backgroundColor: STATUS_HEX[session.status] }}
      />
      <span className="tnum w-12 shrink-0 text-sm font-semibold text-ink">
        {toFa(session.time)}
      </span>
      <div className="min-w-0 flex-1">
        <p className="truncate text-sm font-medium text-ink group-hover:text-brand-600">
          {patient?.name}
        </p>
        <p className="truncate text-2xs text-ink-muted">
          {consultant?.name} · {SESSION_TYPE[session.type].label}
        </p>
      </div>
      <span
        className={cn(
          "hidden shrink-0 rounded-full px-2 py-1 text-2xs font-semibold sm:inline-flex",
          SESSION_STATUS[session.status].bg,
          SESSION_STATUS[session.status].text,
        )}
      >
        {SESSION_STATUS[session.status].label}
      </span>
    </Link>
  );
}
