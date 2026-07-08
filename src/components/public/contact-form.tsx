"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Send, CheckCircle2, RotateCcw } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

const METHODS = [
  { value: "call", label: "تماس تلفنی" },
  { value: "sms", label: "پیامک" },
  { value: "whatsapp", label: "واتس‌اپ" },
];

export function ContactForm() {
  const [method, setMethod] = useState("call");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const [sent, setSent] = useState(false);
  const [error, setError] = useState<string | null>(null);

  function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!name.trim() || !phone.trim()) {
      setError("نام و شماره تماس را وارد کنید تا بتوانیم با شما تماس بگیریم.");
      return;
    }
    setError(null);
    setSent(true);
  }

  function reset() {
    setSent(false);
    setName("");
    setPhone("");
    setMessage("");
    setMethod("call");
  }

  const labelCls = "mb-1.5 block text-2xs font-medium text-ink-muted";
  const fieldCls =
    "w-full rounded-xl border border-line bg-surface-2/50 px-3 py-2.5 text-sm text-ink placeholder:text-ink-muted transition-colors focus:border-brand-300 focus:bg-surface focus:outline-none focus:ring-4 focus:ring-brand/10";

  if (sent) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.98 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        className="flex h-full flex-col items-center justify-center rounded-2xl border border-line bg-surface p-8 text-center shadow-card"
      >
        <span className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-status-completed-bg text-status-completed">
          <CheckCircle2 className="h-7 w-7" strokeWidth={1.8} />
        </span>
        <h3 className="mt-4 text-lg font-semibold text-ink">درخواست شما ثبت شد</h3>
        <p className="mt-2 max-w-sm text-sm leading-relaxed text-ink-muted">
          به‌زودی در ساعات کاری با شما تماس می‌گیریم تا زمان جلسه را با هم هماهنگ
          کنیم. اگر فوری است، می‌توانید مستقیم با کلینیک تماس بگیرید.
        </p>
        <button
          onClick={reset}
          className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-brand-600 transition-colors hover:text-brand-700"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          ثبت درخواست دیگر
        </button>
      </motion.div>
    );
  }

  return (
    <form onSubmit={submit} className="rounded-2xl border border-line bg-surface p-6 shadow-card">
      <h3 className="text-base font-semibold text-ink">درخواست رزرو جلسه</h3>
      <p className="mt-1 text-2xs text-ink-muted">
        فرم را پر کنید؛ همکاران ما برای هماهنگی زمان جلسه با شما تماس می‌گیرند.
      </p>

      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="ct-name" className={labelCls}>نام و نام خانوادگی</label>
          <input id="ct-name" value={name} onChange={(e) => setName(e.target.value)} placeholder="نام شما" className={fieldCls} />
        </div>
        <div>
          <label htmlFor="ct-phone" className={labelCls}>شماره تماس</label>
          <input id="ct-phone" value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="۰۹۱۲ ۰۰۰ ۰۰ ۰۰" inputMode="tel" dir="ltr" className={cn(fieldCls, "text-right")} />
        </div>
      </div>

      <div className="mt-4">
        <span className={labelCls}>روش تماس ترجیحی</span>
        <div className="inline-flex rounded-xl border border-line bg-surface-2/60 p-1">
          {METHODS.map((m) => (
            <button
              key={m.value}
              type="button"
              onClick={() => setMethod(m.value)}
              className={cn(
                "rounded-lg px-3.5 py-1.5 text-xs font-medium transition-colors",
                method === m.value ? "bg-brand text-white shadow-sm" : "text-ink-soft hover:text-ink",
              )}
            >
              {m.label}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-4">
        <label htmlFor="ct-msg" className={labelCls}>توضیح کوتاه (اختیاری)</label>
        <textarea id="ct-msg" value={message} onChange={(e) => setMessage(e.target.value)} rows={3} placeholder="اگر ترجیح خاصی دارید — مثلاً نوع جلسه یا زمان مناسب — این‌جا بنویسید." className={cn(fieldCls, "resize-none")} />
      </div>

      {error && (
        <p className="mt-3 rounded-lg bg-risk-high-bg px-3 py-2 text-2xs text-risk-high">{error}</p>
      )}

      <div className="mt-5 flex items-center justify-between gap-3">
        <span className="text-2xs text-ink-faint">نمایشی — ارسال واقعی انجام نمی‌شود</span>
        <Button type="submit" icon={Send}>ارسال درخواست</Button>
      </div>
    </form>
  );
}
