"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

export function Toggle({
  defaultOn = false,
  label,
  description,
  onChange,
}: {
  defaultOn?: boolean;
  label?: string;
  description?: string;
  onChange?: (on: boolean) => void;
}) {
  const [on, setOn] = useState(defaultOn);
  const toggle = () => {
    const next = !on;
    setOn(next);
    onChange?.(next);
  };

  const button = (
    <button
      type="button"
      role="switch"
      aria-checked={on}
      onClick={toggle}
      className={cn(
        "relative inline-flex h-6 w-11 shrink-0 items-center rounded-full transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/40 focus-visible:ring-offset-2",
        on ? "bg-brand" : "bg-line-strong",
      )}
    >
      <motion.span
        layout
        transition={{ type: "spring", stiffness: 520, damping: 34 }}
        className={cn(
          "inline-block h-5 w-5 rounded-full bg-white shadow-sm",
          on ? "mr-[1.375rem]" : "mr-0.5",
        )}
      />
    </button>
  );

  if (!label) return button;

  return (
    <div className="flex items-center justify-between gap-4 py-3">
      <div className="min-w-0">
        <p className="text-sm font-medium text-ink">{label}</p>
        {description && (
          <p className="mt-0.5 text-2xs text-ink-muted">{description}</p>
        )}
      </div>
      {button}
    </div>
  );
}
