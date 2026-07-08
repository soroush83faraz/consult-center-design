"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Quote } from "lucide-react";
import { Avatar } from "@/components/ui/avatar";
import { RatingStars } from "@/components/ui/rating";
import { Tag } from "@/components/ui/badge";
import type { Review } from "@/lib/data/reviews";

export function ReviewCard({ review, isNew }: { review: Review; isNew?: boolean }) {
  const reduce = useReducedMotion();
  const transition = { duration: 0.5, ease: [0.22, 1, 0.36, 1] as const };
  const motionProps = reduce
    ? { animate: { opacity: 1, y: 0 }, transition: { duration: 0 } }
    : isNew
      ? { initial: { opacity: 0, y: -12, scale: 0.98 }, animate: { opacity: 1, y: 0, scale: 1 }, transition }
      : {
          initial: { opacity: 0, y: 16 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true, margin: "-60px" },
          transition,
        };
  return (
    <motion.article
      layout
      {...motionProps}
      className="relative flex h-full flex-col rounded-2xl border border-line bg-surface p-5 shadow-card"
    >
      <Quote className="absolute left-5 top-5 h-7 w-7 text-saffron/25" strokeWidth={1.5} />
      <RatingStars value={review.rating} size={15} />
      <p className="mt-3 flex-1 text-sm leading-7 text-ink-soft">{review.text}</p>
      <div className="mt-4 flex items-center gap-3 border-t border-line pt-4">
        <Avatar initials={review.initials} tone="patient" size="sm" />
        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-semibold text-ink">
            {review.displayName}
          </p>
          <p className="text-2xs text-ink-muted">{review.date}</p>
        </div>
        <Tag tone="brand">{review.category}</Tag>
      </div>
    </motion.article>
  );
}
