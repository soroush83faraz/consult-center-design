"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { MapPin, Video, CalendarClock, Award } from "lucide-react";
import { toFa } from "@/lib/utils";
import type { Consultant } from "@/lib/types";
import { Avatar } from "@/components/ui/avatar";
import { RatingStars } from "@/components/ui/rating";
import { Button } from "@/components/ui/button";

const MODE: Record<
  NonNullable<Consultant["sessionMode"]>,
  { label: string; online: boolean }
> = {
  "in-person": { label: "حضوری", online: false },
  online: { label: "آنلاین", online: true },
  both: { label: "حضوری و آنلاین", online: true },
};

export function PublicConsultantCard({
  consultant,
  index = 0,
}: {
  consultant: Consultant;
  index?: number;
}) {
  const mode = consultant.sessionMode ? MODE[consultant.sessionMode] : null;
  const reduce = useReducedMotion();
  const reveal = reduce
    ? { animate: { opacity: 1, y: 0 }, transition: { duration: 0 } }
    : {
        initial: { opacity: 0, y: 16 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true, margin: "-60px" },
        transition: { duration: 0.5, delay: (index % 3) * 0.07, ease: [0.22, 1, 0.36, 1] as const },
      };

  return (
    <motion.article
      {...reveal}
      whileHover={reduce ? undefined : { y: -4 }}
      className="flex h-full flex-col rounded-2xl border border-line bg-surface p-5 shadow-card transition-shadow duration-300 hover:shadow-raised"
    >
      <div className="flex items-center gap-4">
        {consultant.avatar ? (
          <Image
            src={consultant.avatar}
            alt={`عکس ${consultant.name}`}
            width={80}
            height={80}
            className="h-20 w-20 rounded-2xl object-cover ring-1 ring-line"
          />
        ) : (
          <Avatar initials={consultant.initials} size="xl" className="rounded-2xl" />
        )}
        <div className="min-w-0 flex-1">
          <h3 className="truncate font-semibold text-ink">{consultant.name}</h3>
          <p className="mt-0.5 text-xs text-ink-muted">{consultant.title}</p>
          {typeof consultant.rating === "number" && (
            <div className="mt-1.5 flex items-center gap-1.5">
              <RatingStars value={Math.round(consultant.rating)} size={13} />
              <span className="tnum text-2xs text-ink-muted">
                {toFa(consultant.rating.toFixed(1))} ({toFa(consultant.reviewCount ?? 0)} نظر)
              </span>
            </div>
          )}
        </div>
      </div>

      {consultant.blurb && (
        <p className="mt-4 flex-1 text-sm leading-relaxed text-ink-soft">
          {consultant.blurb}
        </p>
      )}

      <div className="mt-4 flex flex-wrap gap-x-4 gap-y-2 border-t border-line pt-4 text-2xs text-ink-muted">
        <span className="inline-flex items-center gap-1.5">
          <Award className="h-3.5 w-3.5 text-brand-500" />
          {toFa(consultant.yearsExperience)} سال تجربه
        </span>
        {mode && (
          <span className="inline-flex items-center gap-1.5">
            {mode.online ? (
              <Video className="h-3.5 w-3.5 text-brand-500" />
            ) : (
              <MapPin className="h-3.5 w-3.5 text-brand-500" />
            )}
            {mode.label}
          </span>
        )}
        {consultant.nextAvailable && (
          <span className="inline-flex items-center gap-1.5">
            <CalendarClock className="h-3.5 w-3.5 text-brand-500" />
            {consultant.nextAvailable}
          </span>
        )}
      </div>

      <a href="#contact" className="mt-4">
        <Button variant="soft" size="sm" className="w-full">
          رزرو جلسه با {consultant.name.replace("دکتر ", "")}
        </Button>
      </a>
    </motion.article>
  );
}
