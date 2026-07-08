"use client";

import { Search, X } from "lucide-react";
import { cn, toFa } from "@/lib/utils";

export interface FilterOption {
  value: string;
  label: string;
}

export interface FilterGroup {
  key: string;
  label: string;
  value: string;
  options: FilterOption[];
  onChange: (value: string) => void;
}

export function FilterChips({ group }: { group: FilterGroup }) {
  return (
    <div className="flex flex-wrap items-center gap-1.5">
      <span className="ml-1 text-2xs font-medium text-ink-muted">
        {group.label}:
      </span>
      {group.options.map((opt) => {
        const active = group.value === opt.value;
        return (
          <button
            key={opt.value}
            onClick={() => group.onChange(opt.value)}
            className={cn(
              "rounded-lg border px-2.5 py-1 text-2xs font-medium transition-colors duration-150",
              active
                ? "border-brand-200 bg-brand-50 text-brand-700"
                : "border-line bg-surface text-ink-soft hover:bg-surface-2",
            )}
          >
            {opt.label}
          </button>
        );
      })}
    </div>
  );
}

export function SearchFilterBar({
  query,
  onQuery,
  placeholder = "جست‌وجو…",
  filters = [],
  resultCount,
  onReset,
  showReset,
}: {
  query: string;
  onQuery: (v: string) => void;
  placeholder?: string;
  filters?: FilterGroup[];
  resultCount?: number;
  onReset?: () => void;
  showReset?: boolean;
}) {
  return (
    <div className="rounded-2xl border border-line bg-surface p-4 shadow-card">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted" />
          <input
            value={query}
            onChange={(e) => onQuery(e.target.value)}
            placeholder={placeholder}
            className="h-10 w-full rounded-xl border border-line bg-surface-2/60 pr-10 pl-9 text-sm text-ink placeholder:text-ink-muted transition-colors focus:border-brand-300 focus:bg-surface focus:outline-none focus:ring-4 focus:ring-brand/10"
          />
          {query && (
            <button
              onClick={() => onQuery("")}
              className="absolute left-2.5 top-1/2 -translate-y-1/2 rounded-md p-1 text-ink-muted transition-colors hover:bg-surface-2 hover:text-ink"
              aria-label="پاک کردن جست‌وجو"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          )}
        </div>
        {typeof resultCount === "number" && (
          <span className="shrink-0 text-2xs text-ink-muted">
            <span className="tnum font-semibold text-ink-soft">
              {toFa(resultCount)}
            </span>{" "}
            نتیجه
          </span>
        )}
      </div>

      {filters.length > 0 && (
        <div className="mt-3 flex flex-col gap-2.5 border-t border-line pt-3">
          {filters.map((g) => (
            <FilterChips key={g.key} group={g} />
          ))}
          {showReset && onReset && (
            <button
              onClick={onReset}
              className="mr-1 mt-0.5 inline-flex w-fit items-center gap-1 text-2xs font-medium text-brand-600 hover:text-brand-700"
            >
              <X className="h-3 w-3" />
              حذف همه فیلترها
            </button>
          )}
        </div>
      )}
    </div>
  );
}
