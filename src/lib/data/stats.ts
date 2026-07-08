/**
 * Aggregated reporting data. In production these would be endpoints like
 * GET /reports/sessions-per-week — here they are precomputed mock series.
 */

export interface Series {
  label: string;
  value: number;
}

export interface DualSeries {
  label: string;
  a: number;
  b: number;
}

export const reports = {
  /** جلسات در هفته — ۸ هفته اخیر */
  sessionsPerWeek: [
    { label: "هفته ۱", value: 96 },
    { label: "هفته ۲", value: 88 },
    { label: "هفته ۳", value: 104 },
    { label: "هفته ۴", value: 99 },
    { label: "هفته ۵", value: 112 },
    { label: "هفته ۶", value: 108 },
    { label: "هفته ۷", value: 121 },
    { label: "هفته ۸", value: 117 },
  ] as Series[],

  /** جلسات در ماه */
  sessionsPerMonth: [
    { label: "اسفند", value: 372 },
    { label: "فروردین", value: 316 },
    { label: "اردیبهشت", value: 428 },
    { label: "خرداد", value: 451 },
    { label: "تیر", value: 289 },
  ] as Series[],

  /** وضعیت جلسات این ماه */
  statusBreakdown: [
    { key: "completed", label: "تکمیل‌شده", value: 342, color: "#3F7256" },
    { key: "scheduled", label: "برنامه‌ریزی‌شده", value: 61, color: "#4C6F7C" },
    { key: "cancelled", label: "لغوشده", value: 28, color: "#9E524C" },
    { key: "noshow", label: "عدم حضور", value: 14, color: "#B07E33" },
    { key: "rescheduled", label: "زمان‌بندی مجدد", value: 19, color: "#6E5C86" },
  ],

  /** میانگین نمره خلق مراجعین — روند هشت‌هفته‌ای */
  moodTrend: [
    { label: "هفته ۱", value: 48 },
    { label: "هفته ۲", value: 51 },
    { label: "هفته ۳", value: 50 },
    { label: "هفته ۴", value: 55 },
    { label: "هفته ۵", value: 58 },
    { label: "هفته ۶", value: 57 },
    { label: "هفته ۷", value: 62 },
    { label: "هفته ۸", value: 64 },
  ] as Series[],

  /** روند پیشرفت میانگین مراجعین فعال */
  progressTrend: [
    { label: "هفته ۱", value: 32 },
    { label: "هفته ۲", value: 36 },
    { label: "هفته ۳", value: 40 },
    { label: "هفته ۴", value: 43 },
    { label: "هفته ۵", value: 47 },
    { label: "هفته ۶", value: 52 },
    { label: "هفته ۷", value: 55 },
    { label: "هفته ۸", value: 59 },
  ] as Series[],

  /** توزیع سطح ریسک مراجعین */
  riskDistribution: [
    { key: "low", label: "ریسک پایین", value: 62, color: "#3F7256" },
    { key: "medium", label: "ریسک متوسط", value: 27, color: "#B07E33" },
    { key: "high", label: "ریسک بالا", value: 11, color: "#A6514A" },
  ],

  /** بار کاری مشاوران — جلسات رزروشده در برابر ظرفیت هفتگی */
  consultantWorkload: [
    { label: "دکتر شریفی", a: 29, b: 32 },
    { label: "دکتر نیک‌نام", a: 21, b: 28 },
    { label: "دکتر موحد", a: 22, b: 26 },
    { label: "دکتر رستمی", a: 18, b: 22 },
    { label: "دکتر احمدی", a: 27, b: 30 },
    { label: "دکتر مرادی", a: 0, b: 24 },
  ] as DualSeries[],

  /** نرخ تکمیل پیگیری‌ها در هفته‌های اخیر */
  followupCompletion: [
    { label: "هفته ۴", value: 74 },
    { label: "هفته ۵", value: 79 },
    { label: "هفته ۶", value: 83 },
    { label: "هفته ۷", value: 81 },
    { label: "هفته ۸", value: 88 },
  ] as Series[],

  /** پرتکرارترین دسته‌های درمانی */
  treatmentCategories: [
    { label: "اضطراب فراگیر", value: 38 },
    { label: "افسردگی", value: 31 },
    { label: "مشکلات زناشویی", value: 22 },
    { label: "اختلال وسواس", value: 18 },
    { label: "اضطراب اجتماعی", value: 16 },
    { label: "استرس شغلی", value: 14 },
    { label: "سوگ و فقدان", value: 9 },
  ] as Series[],

  /** توزیع وضعیت مراجعین */
  patientStatusDistribution: [
    { key: "active", label: "در حال درمان", value: 96, color: "#3F7256" },
    { key: "intake", label: "ارزیابی اولیه", value: 18, color: "#4C6F7C" },
    { key: "paused", label: "متوقف‌شده", value: 12, color: "#B07E33" },
    { key: "completed", label: "تکمیل‌شده", value: 41, color: "#8A9E52" },
  ],
};
