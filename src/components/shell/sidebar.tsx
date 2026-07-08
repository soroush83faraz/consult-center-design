"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { CLINIC } from "@/lib/constants";
import { NAV_GROUPS } from "./nav-items";

function isActive(pathname: string, href: string, match?: string) {
  if (href === "/") return pathname === "/";
  if (match) return pathname === match || pathname.startsWith(match + "/");
  return pathname === href || pathname.startsWith(href + "/");
}

export function SidebarBrand() {
  return (
    <Link
      href="/dashboard"
      className="flex items-center gap-3 rounded-xl px-2 py-1.5 transition-colors hover:bg-brand-50/60"
    >
      <span className="relative inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-brand text-surface shadow-sm">
        {/* A quiet mark: a leaf/pulse — growth + care */}
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" aria-hidden>
          <path
            d="M4 13c0-5 4-9 9-9 3 0 5 1 7 2-1 8-6 12-11 12-2 0-4-1-5-2"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M7 17c2-3 4-5 8-7"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
        </svg>
        <span className="absolute -left-0.5 -top-0.5 h-2 w-2 rounded-full bg-saffron ring-2 ring-brand" />
      </span>
      <span className="leading-tight">
        <span className="block font-display text-xl font-bold text-ink">
          {CLINIC.name}
        </span>
        <span className="block text-2xs text-ink-muted">
          سامانه مدیریت کلینیک
        </span>
      </span>
    </Link>
  );
}

export function SidebarNav({ onNavigate }: { onNavigate?: () => void }) {
  const pathname = usePathname();

  return (
    <nav className="flex flex-1 flex-col gap-6 overflow-y-auto px-3 py-2">
      {NAV_GROUPS.map((group) => (
        <div key={group.title}>
          <p className="eyebrow px-3 pb-2">{group.title}</p>
          <ul className="flex flex-col gap-0.5">
            {group.items.map((item) => {
              const active = isActive(pathname, item.href, item.match);
              const Icon = item.icon;
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={onNavigate}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "group relative flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors duration-200",
                      active
                        ? "text-brand-700"
                        : "text-ink-soft hover:bg-surface-2 hover:text-ink",
                    )}
                  >
                    {active && (
                      <motion.span
                        layoutId="nav-active"
                        className="absolute inset-0 -z-10 rounded-xl bg-brand-50"
                        transition={{
                          type: "spring",
                          stiffness: 420,
                          damping: 34,
                        }}
                      />
                    )}
                    {/* Active edge marker on the right (RTL start) */}
                    <span
                      className={cn(
                        "absolute inset-y-2 right-0 w-1 rounded-full transition-colors",
                        active ? "bg-brand" : "bg-transparent",
                      )}
                    />
                    <Icon
                      className={cn(
                        "h-[1.15rem] w-[1.15rem] shrink-0 transition-colors",
                        active
                          ? "text-brand-600"
                          : "text-ink-muted group-hover:text-ink-soft",
                      )}
                      strokeWidth={active ? 2.1 : 1.8}
                    />
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      ))}
    </nav>
  );
}

export function SidebarFooter() {
  return (
    <div className="border-t border-line px-3 py-3">
      <div className="flex items-center gap-3 rounded-xl px-2 py-2">
        <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-brand-100 text-xs font-semibold text-brand-700 ring-1 ring-inset ring-brand-200">
          ز ک
        </span>
        <div className="min-w-0 leading-tight">
          <p className="truncate text-sm font-semibold text-ink">زهرا کاظمی</p>
          <p className="truncate text-2xs text-ink-muted">مدیر پذیرش</p>
        </div>
      </div>
    </div>
  );
}

export function SidebarContent({ onNavigate }: { onNavigate?: () => void }) {
  return (
    <div className="flex h-full flex-col bg-surface">
      <div className="px-4 pb-2 pt-4">
        <SidebarBrand />
      </div>
      <SidebarNav onNavigate={onNavigate} />
      <SidebarFooter />
    </div>
  );
}
