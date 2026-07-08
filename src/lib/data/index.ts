import { consultants, consultantById } from "./consultants";
import { patients, patientById } from "./patients";
import { sessions, sessionById } from "./sessions";
import { followUps, followUpById } from "./followups";
import { reports } from "./stats";
import { TODAY } from "../constants";
import type { Session } from "../types";

export { consultants, patients, sessions, followUps, reports };
export { consultantById, patientById, sessionById, followUpById };

const timeToMinutes = (t: string) => {
  const [h, m] = t.split(":").map(Number);
  return h * 60 + m;
};

const byTime = (a: Session, b: Session) =>
  timeToMinutes(a.time) - timeToMinutes(b.time);

const byDateTime = (a: Session, b: Session) =>
  a.date.jd - b.date.jd || timeToMinutes(a.time) - timeToMinutes(b.time);

/* --------------------------------- joins -------------------------------- */
export const getConsultant = (id: string) => consultantById(id);
export const getPatient = (id: string) => patientById(id);

export function getSessionParties(session: Session) {
  return {
    patient: patientById(session.patientId),
    consultant: consultantById(session.consultantId),
  };
}

/* -------------------------------- sessions ------------------------------ */
export const todaySessions = () =>
  sessions.filter((s) => s.date.jd === TODAY.jd).sort(byTime);

export const upcomingSessions = (limit?: number) => {
  const list = sessions
    .filter((s) => s.date.jd > TODAY.jd && s.status === "scheduled")
    .sort(byDateTime);
  return typeof limit === "number" ? list.slice(0, limit) : list;
};

export const sessionsForPatient = (patientId: string) =>
  sessions
    .filter((s) => s.patientId === patientId)
    .sort((a, b) => b.date.jd - a.date.jd || byTime(b, a));

export const sessionsForConsultant = (consultantId: string) =>
  sessions.filter((s) => s.consultantId === consultantId).sort(byDateTime);

export const sessionsForConsultantToday = (consultantId: string) =>
  todaySessions().filter((s) => s.consultantId === consultantId);

/* -------------------------------- patients ------------------------------ */
export const patientsForConsultant = (consultantId: string) =>
  patients.filter((p) => p.consultantId === consultantId);

/** High-priority = high risk, or needs follow-up with elevated risk. */
export const highPriorityPatients = () =>
  patients
    .filter(
      (p) =>
        p.signals.risk === "high" ||
        (p.needsFollowUp && p.signals.risk !== "low"),
    )
    .sort((a, b) => {
      const rank = { high: 0, medium: 1, low: 2 } as const;
      return rank[a.signals.risk] - rank[b.signals.risk];
    });

/* ------------------------------- follow-ups ----------------------------- */
export const followUpsForPatient = (patientId: string) =>
  followUps.filter((f) => f.patientId === patientId);

export const urgentFollowUps = () =>
  followUps
    .filter((f) => f.status !== "done" && f.priority !== "low")
    .sort((a, b) => {
      const rank = { overdue: 0, pending: 1, done: 2 } as const;
      const pr = { high: 0, medium: 1, low: 2 } as const;
      return rank[a.status] - rank[b.status] || pr[a.priority] - pr[b.priority];
    });

export const openFollowUps = () => followUps.filter((f) => f.status !== "done");

/* ------------------------------- dashboard ------------------------------ */
export function dashboardSummary() {
  const today = todaySessions();
  const completed = today.filter((s) => s.status === "completed").length;
  const scheduled = today.filter((s) => s.status === "scheduled").length;
  const missed = today.filter(
    (s) => s.status === "noshow" || s.status === "cancelled",
  ).length;
  const activePatients = patients.filter((p) => p.status === "active").length;
  const highRisk = patients.filter((p) => p.signals.risk === "high").length;
  const openFu = openFollowUps().length;
  const overdueFu = followUps.filter((f) => f.status === "overdue").length;

  return {
    todayTotal: today.length,
    completed,
    scheduled,
    missed,
    activePatients,
    highRisk,
    openFollowUps: openFu,
    overdueFollowUps: overdueFu,
    consultantsOnDuty: consultants.filter((c) => c.availability !== "leave")
      .length,
  };
}
