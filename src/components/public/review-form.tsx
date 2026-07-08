"use client";

import { useState } from "react";
import { Star, Send } from "lucide-react";
import { cn } from "@/lib/utils";
import { reviewCategories, type Review } from "@/lib/data/reviews";
import { Button } from "@/components/ui/button";

function toInitials(name: string) {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "؟";
  if (parts.length === 1) return parts[0].slice(0, 2);
  return `${parts[0][0]}. ${parts[1][0]}`;
}

export function ReviewForm({
  onAdd,
}: {
  onAdd: (review: Review) => void;
}) {
  const [name, setName] = useState("");
  const [rating, setRating] = useState(0);
  const [hover, setHover] = useState(0);
  const [category, setCategory] = useState(reviewCategories[0]);
  const [text, setText] = useState("");
  const [error, setError] = useState<string | null>(null);

  function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!name.trim() || !text.trim() || rating === 0) {
      setError("برای ثبت نظر، نام، امتیاز و متن را کامل کنید.");
      return;
    }
    setError(null);
    onAdd({
      id: `local-${name}-${text.length}-${rating}`,
      initials: toInitials(name),
      displayName: name.trim(),
      rating,
      category,
      text: text.trim(),
      date: "چند لحظه پیش",
    });
    setName("");
    setRating(0);
    setText("");
    setCategory(reviewCategories[0]);
  }

  const labelCls = "mb-1.5 block text-2xs font-medium text-ink-muted";
  const fieldCls =
    "w-full rounded-xl border border-line bg-surface-2/50 px-3 py-2.5 text-sm text-ink placeholder:text-ink-muted transition-colors focus:border-brand-300 focus:bg-surface focus:outline-none focus:ring-4 focus:ring-brand/10";

  return (
    <form onSubmit={submit} className="rounded-2xl border border-line bg-surface p-5 shadow-card">
      <h3 className="text-base font-semibold text-ink">تجربه‌تان را بنویسید</h3>
      <p className="mt-1 text-2xs text-ink-muted">
        نظر شما پس از ثبت، همین‌جا نمایش داده می‌شود. برای حفظ حریم خصوصی، تنها نام
        یا حرف اول کافی است.
      </p>

      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="rv-name" className={labelCls}>نام یا حروف اول</label>
          <input
            id="rv-name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="مثلاً: سارا م."
            className={fieldCls}
          />
        </div>
        <div>
          <label htmlFor="rv-cat" className={labelCls}>دسته خدمت</label>
          <select
            id="rv-cat"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className={cn(fieldCls, "cursor-pointer")}
          >
            {reviewCategories.map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
        </div>
      </div>

      <div className="mt-4">
        <span className={labelCls}>امتیاز شما</span>
        <div className="flex items-center gap-1" onMouseLeave={() => setHover(0)}>
          {[1, 2, 3, 4, 5].map((i) => (
            <button
              key={i}
              type="button"
              onClick={() => setRating(i)}
              onMouseEnter={() => setHover(i)}
              aria-label={`${i} ستاره`}
              className="rounded-md p-0.5 transition-transform hover:scale-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/40"
            >
              <Star
                className={cn(
                  "h-6 w-6 transition-colors",
                  (hover || rating) >= i ? "fill-saffron text-saffron" : "fill-line text-line",
                )}
                strokeWidth={0}
              />
            </button>
          ))}
        </div>
      </div>

      <div className="mt-4">
        <label htmlFor="rv-text" className={labelCls}>متن نظر</label>
        <textarea
          id="rv-text"
          value={text}
          onChange={(e) => setText(e.target.value)}
          rows={3}
          placeholder="تجربه‌تان از همراهی با کلینیک را در چند جمله بنویسید…"
          className={cn(fieldCls, "resize-none")}
        />
      </div>

      {error && (
        <p className="mt-3 rounded-lg bg-risk-high-bg px-3 py-2 text-2xs text-risk-high">
          {error}
        </p>
      )}

      <div className="mt-4 flex items-center justify-between gap-3">
        <span className="text-2xs text-ink-faint">نمایشی — فقط روی همین مرورگر ذخیره می‌شود</span>
        <Button type="submit" icon={Send}>ثبت نظر</Button>
      </div>
    </form>
  );
}
