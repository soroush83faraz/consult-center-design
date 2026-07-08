"use client";

import { useState, useMemo } from "react";
import { useSearchParams } from "next/navigation";
import { LayoutGrid, List, UserPlus, SearchX } from "lucide-react";
import { cn } from "@/lib/utils";
import { patients, consultants } from "@/lib/data";
import { PageHeader } from "@/components/ui/page-header";
import { Button } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/empty-state";
import { Stagger } from "@/components/ui/motion";
import { PatientCard, PatientRow } from "@/components/patient-card";
import {
  SearchFilterBar,
  type FilterGroup,
} from "@/components/filters/search-filter-bar";

export function PatientsView() {
  const params = useSearchParams();
  const [query, setQuery] = useState(params.get("q") ?? "");
  const [status, setStatus] = useState("all");
  const [risk, setRisk] = useState("all");
  const [consultant, setConsultant] = useState("all");
  const [followup, setFollowup] = useState("all");
  const [layout, setLayout] = useState<"grid" | "list">("grid");

  const filtered = useMemo(() => {
    const q = query.trim();
    return patients.filter((p) => {
      if (q && !`${p.name} ${p.category} ${p.reasonForVisit}`.includes(q))
        return false;
      if (status !== "all" && p.status !== status) return false;
      if (risk !== "all" && p.signals.risk !== risk) return false;
      if (consultant !== "all" && p.consultantId !== consultant) return false;
      if (followup === "needs" && !p.needsFollowUp) return false;
      return true;
    });
  }, [query, status, risk, consultant, followup]);

  const filters: FilterGroup[] = [
    {
      key: "status",
      label: "وضعیت",
      value: status,
      onChange: setStatus,
      options: [
        { value: "all", label: "همه" },
        { value: "active", label: "در حال درمان" },
        { value: "intake", label: "ارزیابی اولیه" },
        { value: "paused", label: "متوقف‌شده" },
        { value: "completed", label: "تکمیل‌شده" },
      ],
    },
    {
      key: "risk",
      label: "سطح ریسک",
      value: risk,
      onChange: setRisk,
      options: [
        { value: "all", label: "همه" },
        { value: "low", label: "پایین" },
        { value: "medium", label: "متوسط" },
        { value: "high", label: "بالا" },
      ],
    },
    {
      key: "consultant",
      label: "مشاور",
      value: consultant,
      onChange: setConsultant,
      options: [
        { value: "all", label: "همه" },
        ...consultants.map((c) => ({ value: c.id, label: c.name })),
      ],
    },
    {
      key: "followup",
      label: "پیگیری",
      value: followup,
      onChange: setFollowup,
      options: [
        { value: "all", label: "همه" },
        { value: "needs", label: "نیازمند پیگیری" },
      ],
    },
  ];

  const hasFilters =
    status !== "all" ||
    risk !== "all" ||
    consultant !== "all" ||
    followup !== "all" ||
    query !== "";

  function reset() {
    setQuery("");
    setStatus("all");
    setRisk("all");
    setConsultant("all");
    setFollowup("all");
  }

  return (
    <div>
      <PageHeader
        eyebrow="پرونده‌ها"
        title="مراجعین"
        subtitle={`مدیریت ${patients.length} پرونده فعال و بایگانی‌شده کلینیک، همراه با نمای بالینی هر مراجع.`}
        actions={
          <>
            <div className="inline-flex rounded-xl border border-line bg-surface p-1">
              <button
                onClick={() => setLayout("grid")}
                className={cn(
                  "inline-flex h-8 w-8 items-center justify-center rounded-lg transition-colors",
                  layout === "grid" ? "bg-brand-50 text-brand-700" : "text-ink-muted hover:text-ink",
                )}
                aria-label="نمای کارت"
              >
                <LayoutGrid className="h-4 w-4" />
              </button>
              <button
                onClick={() => setLayout("list")}
                className={cn(
                  "inline-flex h-8 w-8 items-center justify-center rounded-lg transition-colors",
                  layout === "list" ? "bg-brand-50 text-brand-700" : "text-ink-muted hover:text-ink",
                )}
                aria-label="نمای فهرست"
              >
                <List className="h-4 w-4" />
              </button>
            </div>
            <Button icon={UserPlus}>مراجع جدید</Button>
          </>
        }
      />

      <SearchFilterBar
        query={query}
        onQuery={setQuery}
        placeholder="جست‌وجو بر اساس نام، دسته درمانی یا دلیل مراجعه…"
        filters={filters}
        resultCount={filtered.length}
        showReset={hasFilters}
        onReset={reset}
      />

      {filtered.length > 0 ? (
        layout === "grid" ? (
          <Stagger className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {filtered.map((p) => (
              <PatientCard key={p.id} patient={p} />
            ))}
          </Stagger>
        ) : (
          <div className="mt-5 rounded-2xl border border-line bg-surface p-2 shadow-card">
            <div className="hidden grid-cols-12 gap-3 border-b border-line px-3 py-2 text-2xs font-semibold text-ink-muted sm:grid">
              <span className="col-span-4">مراجع</span>
              <span className="col-span-3">مشاور</span>
              <span className="col-span-3">وضعیت</span>
              <span className="col-span-2 text-left">ریسک</span>
            </div>
            <Stagger className="flex flex-col">
              {filtered.map((p) => (
                <PatientRow key={p.id} patient={p} />
              ))}
            </Stagger>
          </div>
        )
      ) : (
        <div className="mt-5">
          <EmptyState
            icon={SearchX}
            title="مراجعی یافت نشد"
            description="با فیلترها و عبارت جست‌وجوی فعلی نتیجه‌ای پیدا نشد. فیلترها را بازنشانی کنید یا عبارت دیگری بجویید."
            action={
              <Button variant="soft" onClick={reset}>
                بازنشانی فیلترها
              </Button>
            }
          />
        </div>
      )}
    </div>
  );
}
