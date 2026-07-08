import Link from "next/link";
import { Compass } from "lucide-react";

export default function NotFound() {
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center text-center">
      <span className="inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-brand-50 text-brand-500">
        <Compass className="h-7 w-7" strokeWidth={1.6} />
      </span>
      <p className="eyebrow mt-6">خطای ۴۰۴</p>
      <h1 className="mt-2 font-display text-3xl font-semibold text-ink">
        این صفحه پیدا نشد
      </h1>
      <p className="mt-2 max-w-sm text-sm text-ink-muted">
        نشانی‌ای که دنبال آن بودید وجود ندارد یا جابه‌جا شده است. از صفحه اصلی
        دوباره شروع کنید.
      </p>
      <Link
        href="/"
        className="mt-6 inline-flex h-11 items-center gap-2 rounded-xl bg-brand px-5 text-sm font-medium text-white shadow-sm transition-colors hover:bg-brand-600"
      >
        بازگشت به صفحه اصلی
      </Link>
    </div>
  );
}
