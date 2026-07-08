/**
 * Domain model for the آرام clinic dashboard.
 * Shapes are written as if they will later be served by a REST/GraphQL API:
 * flat entities referenced by id, no UI concerns leaking in.
 */

export type SessionStatus =
  | "scheduled"
  | "completed"
  | "cancelled"
  | "noshow"
  | "rescheduled";

export type RiskLevel = "low" | "medium" | "high";

export type PatientStatus = "active" | "intake" | "paused" | "completed";

export type ConsultantAvailability = "available" | "busy" | "leave";

export type SessionType =
  | "in-person"
  | "online"
  | "intake"
  | "couple"
  | "group"
  | "follow-up";

export type FollowUpPriority = "high" | "medium" | "low";
export type FollowUpStatus = "pending" | "done" | "overdue";

/** The four clinical signals that make up the «نمای بالینی» signature. */
export interface ClinicalSignals {
  /** خلق — mood, 0–100 */
  mood: number;
  /** تعامل — engagement, 0–100 */
  engagement: number;
  /** پیشرفت — progress toward goals, 0–100 */
  progress: number;
  /** ریسک — risk level */
  risk: RiskLevel;
}

export interface JalaliDate {
  jy: number;
  jm: number; // 1–12
  jd: number; // 1–31
  /** Weekday index, 0 = شنبه … 6 = جمعه */
  weekday: number;
}

export interface Consultant {
  id: string;
  name: string;
  title: string; // تخصص
  initials: string;
  specialties: string[];
  availability: ConsultantAvailability;
  availabilityNote: string;
  activePatients: number;
  todaySessions: number;
  completedThisMonth: number;
  /** Weekly capacity in sessions, for workload bars */
  weeklyCapacity: number;
  weeklyBooked: number;
  /** Consultant performance score 0–100 (satisfaction + adherence) */
  performance: number;
  yearsExperience: number;
  /* ---- public profile fields (used by the marketing site) ---- */
  /** Portrait path under /public, or omitted to fall back to a monogram */
  avatar?: string;
  /** Public rating 0–5 */
  rating?: number;
  reviewCount?: number;
  /** Warm one-line intro shown on the public site */
  blurb?: string;
  sessionMode?: "in-person" | "online" | "both";
  /** Human label for next opening, e.g. «شنبه و دوشنبه» */
  nextAvailable?: string;
}

export interface EmergencyContact {
  name: string;
  relation: string;
  phone: string;
}

export interface PatientDocument {
  id: string;
  title: string;
  kind: "assessment" | "report" | "consent" | "referral" | "image";
  date: string; // display Jalali
  size: string;
}

export interface ProgressPoint {
  label: string; // session marker e.g. «جلسه ۳»
  mood: number;
  progress: number;
}

export interface Patient {
  id: string;
  name: string;
  age: number;
  gender: "female" | "male";
  phone: string;
  initials: string;
  consultantId: string;
  status: PatientStatus;
  category: string; // دسته درمانی
  reasonForVisit: string; // دلیل مراجعه
  description: string; // شرح مراجع
  condition: string; // وضعیت کنونی
  treatmentGoals: string[]; // اهداف درمانی
  riskFlags: string[]; // نشانه‌های هشدار
  signals: ClinicalSignals;
  needsFollowUp: boolean;
  emergencyContact: EmergencyContact;
  documents: PatientDocument[];
  startedAt: string; // display Jalali «آغاز درمان»
  totalSessions: number;
  nextSessionId?: string;
  progressSeries: ProgressPoint[];
}

export interface SessionAttachment {
  id: string;
  title: string;
  kind: PatientDocument["kind"];
  size: string;
}

export interface Session {
  id: string;
  patientId: string;
  consultantId: string;
  date: JalaliDate;
  dateLabel: string; // «۱۷ تیر»
  time: string; // "10:30" (Latin, converted at render)
  durationMin: number;
  type: SessionType;
  status: SessionStatus;
  description: string; // شرح جلسه
  notes?: string; // یادداشت مشاور (only when completed)
  rating?: number; // ارزیابی کلی 1–5 (only when completed)
  signals?: ClinicalSignals; // recorded at session end
  followUpRequired: boolean;
  followUpNote?: string;
  attachments: SessionAttachment[];
  room?: string; // اتاق / لینک
}

export interface FollowUp {
  id: string;
  patientId: string;
  consultantId: string;
  sessionId?: string;
  title: string;
  reason: string;
  priority: FollowUpPriority;
  status: FollowUpStatus;
  dueLabel: string; // «فردا» / «۲ روز پیش»
  dueDate: string; // display Jalali
  overdueByDays?: number;
}
