"use client";

import { useState, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";
import { reviews as mockReviews, type Review } from "@/lib/data/reviews";
import { ReviewCard } from "./review-card";
import { ReviewForm } from "./review-form";

const STORAGE_KEY = "aram_reviews";

export function ReviewsSection() {
  const [added, setAdded] = useState<Review[]>([]);
  const [toast, setToast] = useState(false);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) setAdded(JSON.parse(raw) as Review[]);
    } catch {
      /* ignore malformed storage */
    }
  }, []);

  function handleAdd(review: Review) {
    setAdded((prev) => {
      const next = [review, ...prev];
      try {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      } catch {
        /* storage unavailable — keep in memory only */
      }
      return next;
    });
    setToast(true);
    window.setTimeout(() => setToast(false), 2800);
  }

  const all = [...added, ...mockReviews];

  return (
    <div className="grid gap-8 lg:grid-cols-[1fr_360px] lg:items-start lg:gap-10">
      {/* Reviews list */}
      <div className="grid gap-4 sm:grid-cols-2">
        <AnimatePresence initial={false}>
          {all.map((r, i) => (
            <ReviewCard key={r.id} review={r} isNew={i < added.length} />
          ))}
        </AnimatePresence>
      </div>

      {/* Form */}
      <div className="lg:sticky lg:top-24">
        <ReviewForm onAdd={handleAdd} />
      </div>

      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 16 }}
            className="fixed bottom-6 left-1/2 z-50 flex -translate-x-1/2 items-center gap-2 rounded-xl bg-ink px-4 py-3 text-sm font-medium text-white shadow-panel"
          >
            <CheckCircle2 className="h-4 w-4 text-status-completed" />
            نظر شما ثبت شد. سپاس‌گزاریم که تجربه‌تان را به اشتراک گذاشتید.
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
