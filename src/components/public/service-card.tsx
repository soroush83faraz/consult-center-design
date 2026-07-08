"use client";

import { motion, useReducedMotion } from "framer-motion";
import {
  UserRound,
  HeartHandshake,
  UsersRound,
  Wind,
  Sprout,
  LifeBuoy,
  Video,
  ClipboardList,
  type LucideIcon,
} from "lucide-react";
import type { Service } from "@/lib/data/services";

const ICONS: Record<string, LucideIcon> = {
  "user-round": UserRound,
  "heart-handshake": HeartHandshake,
  "users-round": UsersRound,
  wind: Wind,
  sprout: Sprout,
  "life-buoy": LifeBuoy,
  video: Video,
  "clipboard-list": ClipboardList,
};

export function ServiceCard({ service, index = 0 }: { service: Service; index?: number }) {
  const Icon = ICONS[service.icon] ?? UserRound;
  const reduce = useReducedMotion();
  const reveal = reduce
    ? { animate: { opacity: 1, y: 0 }, transition: { duration: 0 } }
    : {
        initial: { opacity: 0, y: 16 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true, margin: "-60px" },
        transition: { duration: 0.5, delay: (index % 4) * 0.06, ease: [0.22, 1, 0.36, 1] as const },
      };

  return (
    <motion.article
      {...reveal}
      whileHover={reduce ? undefined : { y: -4 }}
      className="group flex h-full flex-col rounded-2xl border border-line bg-surface p-5 shadow-card transition-shadow duration-300 hover:shadow-raised"
    >
      <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-50 text-brand-600 transition-colors duration-300 group-hover:bg-brand group-hover:text-white">
        <Icon className="h-5 w-5" strokeWidth={1.8} />
      </span>
      <h3 className="mt-4 text-base font-semibold text-ink">{service.title}</h3>
      <p className="mt-1.5 text-sm leading-relaxed text-ink-muted">
        {service.blurb}
      </p>
    </motion.article>
  );
}
