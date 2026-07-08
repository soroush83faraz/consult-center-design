import {
  LayoutDashboard,
  CalendarDays,
  Sun,
  Users,
  Stethoscope,
  BellRing,
  BarChart3,
  Settings,
  type LucideIcon,
} from "lucide-react";

export interface NavItem {
  href: string;
  label: string;
  icon: LucideIcon;
  /** Match sub-routes too (e.g. /patients/p1) */
  match?: string;
}

export const NAV_GROUPS: { title: string; items: NavItem[] }[] = [
  {
    title: "مرور",
    items: [
      { href: "/dashboard", label: "داشبورد", icon: LayoutDashboard },
      { href: "/today", label: "جلسات امروز", icon: Sun },
      { href: "/calendar", label: "تقویم جلسات", icon: CalendarDays },
    ],
  },
  {
    title: "پرونده‌ها",
    items: [
      { href: "/patients", label: "مراجعین", icon: Users, match: "/patients" },
      {
        href: "/consultants",
        label: "مشاوران",
        icon: Stethoscope,
        match: "/consultants",
      },
      { href: "/followups", label: "پیگیری‌ها", icon: BellRing },
    ],
  },
  {
    title: "مدیریت",
    items: [
      { href: "/reports", label: "گزارش‌ها و آمار", icon: BarChart3 },
      { href: "/settings", label: "تنظیمات", icon: Settings },
    ],
  },
];
