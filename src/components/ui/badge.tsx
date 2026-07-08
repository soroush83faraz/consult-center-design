import { cn } from "@/lib/utils";
import {
  SESSION_STATUS,
  RISK,
  PATIENT_STATUS,
  FOLLOWUP_PRIORITY,
  FOLLOWUP_STATUS,
  AVAILABILITY,
} from "@/lib/constants";
import type {
  SessionStatus,
  RiskLevel,
  PatientStatus,
  FollowUpPriority,
  FollowUpStatus,
  ConsultantAvailability,
} from "@/lib/types";

const shell =
  "inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-2xs font-semibold leading-none";

function Dot({ className }: { className: string }) {
  return <span className={cn("h-1.5 w-1.5 rounded-full", className)} />;
}

export function StatusBadge({ status }: { status: SessionStatus }) {
  const m = SESSION_STATUS[status];
  return (
    <span className={cn(shell, m.bg, m.text)}>
      <Dot className={m.dot} />
      {m.label}
    </span>
  );
}

export function RiskBadge({
  level,
  full = false,
}: {
  level: RiskLevel;
  full?: boolean;
}) {
  const m = RISK[level];
  return (
    <span className={cn(shell, m.bg, m.text)}>
      <Dot className={m.dot} />
      {full ? m.label : m.short}
    </span>
  );
}

export function PatientStatusBadge({ status }: { status: PatientStatus }) {
  const m = PATIENT_STATUS[status];
  return (
    <span className={cn(shell, m.bg, m.text)}>
      <Dot className={m.dot} />
      {m.label}
    </span>
  );
}

export function PriorityBadge({ priority }: { priority: FollowUpPriority }) {
  const m = FOLLOWUP_PRIORITY[priority];
  return (
    <span className={cn(shell, m.bg, m.text)}>
      <Dot className={m.dot} />
      {m.label}
    </span>
  );
}

export function FollowUpStatusBadge({ status }: { status: FollowUpStatus }) {
  const m = FOLLOWUP_STATUS[status];
  return <span className={cn(shell, m.bg, m.text)}>{m.label}</span>;
}

export function AvailabilityBadge({
  availability,
}: {
  availability: ConsultantAvailability;
}) {
  const m = AVAILABILITY[availability];
  return (
    <span className={cn(shell, m.bg, m.text)}>
      <Dot className={m.dot} />
      {m.label}
    </span>
  );
}

/** Neutral utility badge for counts and tags. */
export function Tag({
  children,
  tone = "neutral",
  className,
}: {
  children: React.ReactNode;
  tone?: "neutral" | "brand" | "saffron";
  className?: string;
}) {
  const tones = {
    neutral: "bg-surface-2 text-ink-soft border border-line",
    brand: "bg-brand-50 text-brand-700",
    saffron: "bg-saffron-soft text-saffron-ink",
  };
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-lg px-2 py-0.5 text-2xs font-medium",
        tones[tone],
        className,
      )}
    >
      {children}
    </span>
  );
}
