import Link from "next/link";
import { Instagram, Send, Linkedin, ShieldCheck, type LucideIcon } from "lucide-react";
import { clinicInfo } from "@/lib/data/clinic";

const SOCIAL_ICONS: Record<string, LucideIcon> = {
  instagram: Instagram,
  send: Send,
  linkedin: Linkedin,
};

const LINKS = [
  { href: "#services", label: "خدمات" },
  { href: "#consultants", label: "مشاوران" },
  { href: "#reviews", label: "نظرات مراجعین" },
  { href: "#faq", label: "پرسش‌های رایج" },
  { href: "#contact", label: "تماس با ما" },
];

export function PublicFooter() {
  return (
    <footer className="border-t border-line bg-surface">
      <div className="mx-auto max-w-[1200px] px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr]">
          {/* Brand + description */}
          <div>
            <div className="flex items-center gap-3">
              <span className="relative inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-brand text-surface">
                <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" aria-hidden>
                  <path d="M4 13c0-5 4-9 9-9 3 0 5 1 7 2-1 8-6 12-11 12-2 0-4-1-5-2" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                  <path d="M7 17c2-3 4-5 8-7" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
                </svg>
              </span>
              <span className="font-display text-xl font-bold text-ink">
                {clinicInfo.fullName}
              </span>
            </div>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-ink-muted">
              فضایی امن و محرمانه برای گفت‌وگو، مشاوره و همراهی در مسیر آرامش —
              حضوری و آنلاین، با تیمی که با احترام کنار شماست.
            </p>
            <div className="mt-5 flex items-center gap-2">
              {clinicInfo.socials.map((s) => {
                const Icon = SOCIAL_ICONS[s.icon] ?? Send;
                return (
                  <span
                    key={s.label}
                    title={`${s.label} (نمایشی)`}
                    aria-disabled
                    className="inline-flex h-9 w-9 cursor-default items-center justify-center rounded-xl border border-line bg-surface text-ink-muted"
                  >
                    <Icon className="h-4 w-4" strokeWidth={1.8} />
                  </span>
                );
              })}
            </div>
          </div>

          {/* Links */}
          <div>
            <h3 className="eyebrow mb-4">دسترسی سریع</h3>
            <ul className="flex flex-col gap-2.5">
              {LINKS.map((l) => (
                <li key={l.href}>
                  <a href={l.href} className="text-sm text-ink-soft transition-colors hover:text-brand-700">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact + hours */}
          <div>
            <h3 className="eyebrow mb-4">تماس</h3>
            <ul className="flex flex-col gap-2.5 text-sm text-ink-soft">
              <li className="tnum">{clinicInfo.phone}</li>
              <li dir="ltr" className="text-right">{clinicInfo.email}</li>
              <li className="leading-relaxed">{clinicInfo.address}</li>
              <li className="tnum text-ink-muted">شنبه تا چهارشنبه، ۸ تا ۲۰</li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-4 border-t border-line pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="flex items-center gap-2 text-2xs text-ink-muted">
            <ShieldCheck className="h-3.5 w-3.5 text-brand-500" />
            اطلاعات شما نزد ما محرمانه می‌ماند و بدون اجازه‌تان با کسی به اشتراک گذاشته نمی‌شود.
          </p>
          <div className="flex items-center gap-4 text-2xs text-ink-muted">
            <span>© ۱۴۰۵ کلینیک آرام</span>
            <Link href="/dashboard" className="font-medium text-ink-soft transition-colors hover:text-brand-700">
              ورود کارکنان
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
