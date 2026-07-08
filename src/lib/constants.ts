import type {
  SessionStatus,
  RiskLevel,
  PatientStatus,
  SessionType,
  ConsultantAvailability,
  FollowUpPriority,
  FollowUpStatus,
} from "./types";

export const CLINIC = {
  name: "آرام",
  fullName: "کلینیک سلامت روان آرام",
  tagline: "مراقبت پیوسته، آرامش پایدار",
  phone: "۰۲۱ ۸۸ ۴۵ ۲۲ ۱۰",
  address: "تهران، خیابان ولیعصر، نبش کوچه یاسمن، پلاک ۱۴",
};

/* ----------------------------- Jalali model ----------------------------- */
/**
 * A minimal, self-contained Jalali model — enough to render labels and the
 * current-month calendar grid without pulling a date library. «امروز» is
 * pinned to چهارشنبه ۱۷ تیر ۱۴۰۵ (2026-07-08).
 */
export const JALALI_MONTHS = [
  "فروردین",
  "اردیبهشت",
  "خرداد",
  "تیر",
  "مرداد",
  "شهریور",
  "مهر",
  "آبان",
  "آذر",
  "دی",
  "بهمن",
  "اسفند",
];

export const WEEKDAYS = [
  "شنبه",
  "یکشنبه",
  "دوشنبه",
  "سه‌شنبه",
  "چهارشنبه",
  "پنجشنبه",
  "جمعه",
];

export const WEEKDAYS_SHORT = ["ش", "ی", "د", "س", "چ", "پ", "ج"];

export const TODAY = {
  jy: 1405,
  jm: 4, // تیر
  jd: 17,
  weekday: 4, // چهارشنبه
  monthDays: 31,
  /** Weekday index of the 1st of Tir 1405 → دوشنبه */
  firstWeekdayIndex: 2,
};

/* ------------------------------ Status meta ----------------------------- */
type Meta = { label: string; text: string; bg: string; dot: string; border: string };

export const SESSION_STATUS: Record<SessionStatus, Meta> = {
  scheduled: {
    label: "برنامه‌ریزی‌شده",
    text: "text-status-scheduled",
    bg: "bg-status-scheduled-bg",
    dot: "bg-status-scheduled",
    border: "border-status-scheduled/25",
  },
  completed: {
    label: "تکمیل‌شده",
    text: "text-status-completed",
    bg: "bg-status-completed-bg",
    dot: "bg-status-completed",
    border: "border-status-completed/25",
  },
  cancelled: {
    label: "لغوشده",
    text: "text-status-cancelled",
    bg: "bg-status-cancelled-bg",
    dot: "bg-status-cancelled",
    border: "border-status-cancelled/25",
  },
  noshow: {
    label: "عدم حضور",
    text: "text-status-noshow",
    bg: "bg-status-noshow-bg",
    dot: "bg-status-noshow",
    border: "border-status-noshow/25",
  },
  rescheduled: {
    label: "زمان‌بندی مجدد",
    text: "text-status-rescheduled",
    bg: "bg-status-rescheduled-bg",
    dot: "bg-status-rescheduled",
    border: "border-status-rescheduled/25",
  },
};

export const RISK: Record<RiskLevel, Meta & { short: string }> = {
  low: {
    label: "ریسک پایین",
    short: "پایین",
    text: "text-risk-low",
    bg: "bg-risk-low-bg",
    dot: "bg-risk-low",
    border: "border-risk-low/25",
  },
  medium: {
    label: "ریسک متوسط",
    short: "متوسط",
    text: "text-risk-medium",
    bg: "bg-risk-medium-bg",
    dot: "bg-risk-medium",
    border: "border-risk-medium/25",
  },
  high: {
    label: "ریسک بالا",
    short: "بالا",
    text: "text-risk-high",
    bg: "bg-risk-high-bg",
    dot: "bg-risk-high",
    border: "border-risk-high/30",
  },
};

export const PATIENT_STATUS: Record<PatientStatus, { label: string; text: string; bg: string; dot: string }> = {
  active: { label: "در حال درمان", text: "text-status-completed", bg: "bg-status-completed-bg", dot: "bg-status-completed" },
  intake: { label: "ارزیابی اولیه", text: "text-status-scheduled", bg: "bg-status-scheduled-bg", dot: "bg-status-scheduled" },
  paused: { label: "متوقف‌شده", text: "text-status-noshow", bg: "bg-status-noshow-bg", dot: "bg-status-noshow" },
  completed: { label: "درمان تکمیل‌شده", text: "text-ink-muted", bg: "bg-surface-2", dot: "bg-ink-faint" },
};

export const SESSION_TYPE: Record<SessionType, { label: string }> = {
  "in-person": { label: "حضوری" },
  online: { label: "آنلاین" },
  intake: { label: "ارزیابی اولیه" },
  couple: { label: "زوج‌درمانی" },
  group: { label: "گروه‌درمانی" },
  "follow-up": { label: "پیگیری" },
};

export const AVAILABILITY: Record<ConsultantAvailability, { label: string; text: string; bg: string; dot: string }> = {
  available: { label: "آماده پذیرش", text: "text-status-completed", bg: "bg-status-completed-bg", dot: "bg-status-completed" },
  busy: { label: "در جلسه", text: "text-status-noshow", bg: "bg-status-noshow-bg", dot: "bg-status-noshow" },
  leave: { label: "مرخصی", text: "text-ink-muted", bg: "bg-surface-2", dot: "bg-ink-faint" },
};

export const FOLLOWUP_PRIORITY: Record<FollowUpPriority, Meta> = {
  high: { label: "فوری", text: "text-risk-high", bg: "bg-risk-high-bg", dot: "bg-risk-high", border: "border-risk-high/30" },
  medium: { label: "متوسط", text: "text-risk-medium", bg: "bg-risk-medium-bg", dot: "bg-risk-medium", border: "border-risk-medium/25" },
  low: { label: "عادی", text: "text-status-scheduled", bg: "bg-status-scheduled-bg", dot: "bg-status-scheduled", border: "border-status-scheduled/25" },
};

export const FOLLOWUP_STATUS: Record<FollowUpStatus, { label: string; text: string; bg: string }> = {
  pending: { label: "در انتظار", text: "text-status-scheduled", bg: "bg-status-scheduled-bg" },
  done: { label: "انجام‌شده", text: "text-status-completed", bg: "bg-status-completed-bg" },
  overdue: { label: "معوق", text: "text-risk-high", bg: "bg-risk-high-bg" },
};

export const SIGNAL_META = {
  mood: { label: "خلق", color: "signal-mood", hex: "#5E9487" },
  engagement: { label: "تعامل", color: "signal-engagement", hex: "#8A9E52" },
  progress: { label: "پیشرفت", color: "signal-progress", hex: "#2C5545" },
  risk: { label: "ریسک", color: "signal-risk", hex: "#A6514A" },
} as const;
