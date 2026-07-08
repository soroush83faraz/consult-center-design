"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Building2,
  ShieldCheck,
  BellRing,
  Tags,
  ActivitySquare,
  Check,
  Plus,
  X,
} from "lucide-react";
import { cn, toFa } from "@/lib/utils";
import { CLINIC, RISK } from "@/lib/constants";
import { PageHeader } from "@/components/ui/page-header";
import { Button } from "@/components/ui/button";
import { Toggle } from "@/components/ui/toggle";
import { Tag } from "@/components/ui/badge";

const SECTIONS = [
  { key: "profile", label: "پروفایل کلینیک", icon: Building2 },
  { key: "roles", label: "نقش‌ها و دسترسی", icon: ShieldCheck },
  { key: "notifications", label: "اعلان‌ها", icon: BellRing },
  { key: "categories", label: "دسته‌های جلسه", icon: Tags },
  { key: "risk", label: "برچسب‌های ریسک", icon: ActivitySquare },
] as const;

type SectionKey = (typeof SECTIONS)[number]["key"];

const ROLES = ["مدیر کلینیک", "مشاور", "کارشناس پذیرش", "حسابداری"];
const PERMISSIONS = [
  "مشاهده پرونده مراجع",
  "ویرایش پرونده و یادداشت",
  "مدیریت جلسات و تقویم",
  "مشاهده گزارش‌ها و آمار",
  "مدیریت امور مالی",
  "تنظیمات سامانه",
];
// rows = permissions, cols = roles
const MATRIX: boolean[][] = [
  [true, true, true, false],
  [true, true, false, false],
  [true, true, true, false],
  [true, false, false, true],
  [true, false, false, true],
  [true, false, false, false],
];

const CATEGORIES = [
  "اضطراب فراگیر",
  "افسردگی",
  "اختلال وسواس فکری-عملی",
  "اختلال اضطراب اجتماعی",
  "مشکلات زناشویی",
  "استرس شغلی",
  "سوگ و فقدان",
  "مدیریت خشم",
  "ترک اعتیاد",
];

const RISK_LABELS = [
  { level: "low" as const, criteria: "بدون نشانه خطر؛ روند درمان پایدار و رو به بهبود." },
  { level: "medium" as const, criteria: "نیازمند پایش منظم؛ نشانه‌های هشدار خفیف تا متوسط." },
  { level: "high" as const, criteria: "نیازمند توجه فوری و ارزیابی ایمنی در هر جلسه." },
];

function LabeledInput({
  label,
  defaultValue,
  dir = "rtl",
}: {
  label: string;
  defaultValue: string;
  dir?: "rtl" | "ltr";
}) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-2xs font-medium text-ink-muted">{label}</span>
      <input
        defaultValue={defaultValue}
        dir={dir}
        className="h-10 w-full rounded-xl border border-line bg-surface-2/50 px-3 text-sm text-ink transition-colors focus:border-brand-300 focus:bg-surface focus:outline-none focus:ring-4 focus:ring-brand/10"
      />
    </label>
  );
}

export default function SettingsPage() {
  const [active, setActive] = useState<SectionKey>("profile");
  const [toast, setToast] = useState<string | null>(null);
  const [categories, setCategories] = useState(CATEGORIES);

  function save(message = "تغییرات ذخیره شد") {
    setToast(message);
    window.setTimeout(() => setToast(null), 2400);
  }

  return (
    <div>
      <PageHeader
        eyebrow="پیکربندی"
        title="تنظیمات"
        subtitle="پیکربندی پروفایل کلینیک، نقش‌ها و دسترسی‌ها، اعلان‌ها و برچسب‌های بالینی. این بخش نمایشی است."
      />

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[220px_1fr]">
        {/* Section nav */}
        <nav className="flex gap-2 overflow-x-auto lg:sticky lg:top-24 lg:h-fit lg:flex-col lg:overflow-visible">
          {SECTIONS.map((s) => (
            <button
              key={s.key}
              onClick={() => setActive(s.key)}
              className={cn(
                "relative flex shrink-0 items-center gap-2.5 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors",
                active === s.key
                  ? "text-brand-700"
                  : "text-ink-soft hover:bg-surface-2 hover:text-ink",
              )}
            >
              {active === s.key && (
                <motion.span
                  layoutId="settings-active"
                  className="absolute inset-0 -z-10 rounded-xl bg-brand-50"
                  transition={{ type: "spring", stiffness: 420, damping: 34 }}
                />
              )}
              <s.icon className="h-[1.1rem] w-[1.1rem]" strokeWidth={1.9} />
              {s.label}
            </button>
          ))}
        </nav>

        {/* Content */}
        <div className="min-w-0">
          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            >
              {active === "profile" && (
                <div className="rounded-2xl border border-line bg-surface p-6 shadow-card">
                  <h2 className="text-base font-semibold text-ink">پروفایل کلینیک</h2>
                  <p className="mt-1 text-xs text-ink-muted">
                    اطلاعات پایه کلینیک که در سربرگ گزارش‌ها و پیام‌ها استفاده می‌شود.
                  </p>
                  <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <LabeledInput label="نام کلینیک" defaultValue={CLINIC.fullName} />
                    <LabeledInput label="شماره تماس" defaultValue={CLINIC.phone} dir="ltr" />
                    <div className="sm:col-span-2">
                      <LabeledInput label="نشانی" defaultValue={CLINIC.address} />
                    </div>
                    <LabeledInput label="ساعت شروع کار" defaultValue="۰۸:۰۰" dir="ltr" />
                    <LabeledInput label="ساعت پایان کار" defaultValue="۲۰:۰۰" dir="ltr" />
                  </div>
                  <div className="mt-6 flex justify-start gap-2 border-t border-line pt-5">
                    <Button onClick={() => save()}>ذخیره تغییرات</Button>
                    <Button variant="secondary">انصراف</Button>
                  </div>
                </div>
              )}

              {active === "roles" && (
                <div className="rounded-2xl border border-line bg-surface p-6 shadow-card">
                  <h2 className="text-base font-semibold text-ink">نقش‌ها و دسترسی‌ها</h2>
                  <p className="mt-1 text-xs text-ink-muted">
                    تعیین سطح دسترسی هر نقش به بخش‌های مختلف سامانه.
                  </p>
                  <div className="mt-5 overflow-x-auto">
                    <table className="w-full min-w-[520px] border-separate border-spacing-0 text-sm">
                      <thead>
                        <tr>
                          <th className="sticky right-0 bg-surface py-3 pl-4 text-right text-2xs font-semibold text-ink-muted">
                            دسترسی
                          </th>
                          {ROLES.map((r) => (
                            <th key={r} className="px-3 py-3 text-center text-2xs font-semibold text-ink-soft">
                              {r}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {PERMISSIONS.map((perm, ri) => (
                          <tr key={perm} className="group">
                            <td className="sticky right-0 border-t border-line bg-surface py-3 pl-4 text-right text-xs text-ink-soft group-hover:bg-surface-2">
                              {perm}
                            </td>
                            {ROLES.map((_, ci) => (
                              <td key={ci} className="border-t border-line px-3 py-3 text-center">
                                {MATRIX[ri][ci] ? (
                                  <span className="mx-auto inline-flex h-6 w-6 items-center justify-center rounded-md bg-brand-50 text-brand-600">
                                    <Check className="h-3.5 w-3.5" strokeWidth={2.6} />
                                  </span>
                                ) : (
                                  <span className="mx-auto inline-flex h-6 w-6 items-center justify-center rounded-md bg-surface-2 text-ink-faint">
                                    <X className="h-3 w-3" strokeWidth={2.2} />
                                  </span>
                                )}
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                  <div className="mt-5 border-t border-line pt-4">
                    <Button onClick={() => save("دسترسی‌ها به‌روزرسانی شد")}>
                      ذخیره دسترسی‌ها
                    </Button>
                  </div>
                </div>
              )}

              {active === "notifications" && (
                <div className="rounded-2xl border border-line bg-surface p-6 shadow-card">
                  <h2 className="text-base font-semibold text-ink">اعلان‌ها</h2>
                  <p className="mt-1 text-xs text-ink-muted">
                    انتخاب رویدادهایی که برای آن‌ها اعلان دریافت می‌کنید.
                  </p>
                  <div className="mt-4 divide-y divide-line">
                    <Toggle defaultOn label="یادآوری جلسات امروز" description="هر روز صبح فهرست جلسات پیش‌رو ارسال شود." />
                    <Toggle defaultOn label="هشدار پیگیری‌های معوق" description="هنگام گذشتن موعد یک پیگیری اطلاع داده شود." />
                    <Toggle defaultOn label="ثبت مراجع پرخطر جدید" description="با افزوده‌شدن مراجعی با ریسک بالا هشدار داده شود." />
                    <Toggle label="گزارش هفتگی عملکرد" description="خلاصه آماری هفته در پایان هر هفته ارسال شود." />
                    <Toggle label="اعلان لغو و عدم حضور" description="هنگام لغو یا عدم حضور مراجع اطلاع داده شود." />
                  </div>
                  <div className="mt-5 border-t border-line pt-4">
                    <Button onClick={() => save("تنظیمات اعلان ذخیره شد")}>ذخیره</Button>
                  </div>
                </div>
              )}

              {active === "categories" && (
                <div className="rounded-2xl border border-line bg-surface p-6 shadow-card">
                  <h2 className="text-base font-semibold text-ink">دسته‌های جلسه</h2>
                  <p className="mt-1 text-xs text-ink-muted">
                    دسته‌های درمانی که هنگام ثبت جلسه و پرونده مراجع در دسترس هستند.
                  </p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {categories.map((c) => (
                      <span
                        key={c}
                        className="group inline-flex items-center gap-1.5 rounded-xl border border-line bg-surface-2/60 px-3 py-1.5 text-xs font-medium text-ink-soft"
                      >
                        {c}
                        <button
                          onClick={() => setCategories((prev) => prev.filter((x) => x !== c))}
                          className="text-ink-faint transition-colors hover:text-risk-high"
                          aria-label={`حذف ${c}`}
                        >
                          <X className="h-3 w-3" strokeWidth={2.4} />
                        </button>
                      </span>
                    ))}
                    <button
                      onClick={() => save("برای افزودن دسته جدید، این نسخه نمایشی است")}
                      className="inline-flex items-center gap-1.5 rounded-xl border border-dashed border-brand-200 bg-brand-50/50 px-3 py-1.5 text-xs font-medium text-brand-600 transition-colors hover:bg-brand-50"
                    >
                      <Plus className="h-3.5 w-3.5" strokeWidth={2.2} />
                      افزودن دسته
                    </button>
                  </div>
                </div>
              )}

              {active === "risk" && (
                <div className="rounded-2xl border border-line bg-surface p-6 shadow-card">
                  <h2 className="text-base font-semibold text-ink">برچسب‌های ریسک</h2>
                  <p className="mt-1 text-xs text-ink-muted">
                    تعریف سطوح ریسک و معیار هر سطح برای ارزیابی یکدست مراجعین.
                  </p>
                  <ul className="mt-5 flex flex-col gap-3">
                    {RISK_LABELS.map((r) => {
                      const meta = RISK[r.level];
                      return (
                        <li
                          key={r.level}
                          className="flex items-start gap-3 rounded-xl border border-line p-4"
                        >
                          <span className={cn("mt-0.5 h-4 w-4 shrink-0 rounded-md", meta.dot)} />
                          <div className="min-w-0 flex-1">
                            <div className="flex items-center gap-2">
                              <span className={cn("rounded-lg px-2 py-0.5 text-2xs font-semibold", meta.bg, meta.text)}>
                                {meta.label}
                              </span>
                            </div>
                            <p className="mt-1.5 text-xs leading-relaxed text-ink-soft">
                              {r.criteria}
                            </p>
                          </div>
                        </li>
                      );
                    })}
                  </ul>
                  <div className="mt-5 flex items-center gap-2 rounded-xl bg-surface-2/60 p-3">
                    <Tag tone="saffron">توجه</Tag>
                    <p className="text-2xs text-ink-muted">
                      تغییر معیارهای ریسک بر ارزیابی همه مراجعین اثر می‌گذارد.
                    </p>
                  </div>
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 16 }}
            className="fixed bottom-6 left-1/2 z-50 flex -translate-x-1/2 items-center gap-2 rounded-xl bg-ink px-4 py-3 text-sm font-medium text-white shadow-panel"
          >
            <Check className="h-4 w-4 text-status-completed" />
            {toast}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
