"use client";

import { CalendarCheck, TrendingUp, Smile, ShieldAlert } from "lucide-react";
import { toFa, pct } from "@/lib/utils";
import { reports } from "@/lib/data";
import { PageHeader } from "@/components/ui/page-header";
import { Panel } from "@/components/ui/card";
import { Meter } from "@/components/ui/meter";
import { StatCard } from "@/components/ui/stat-card";
import { Stagger } from "@/components/ui/motion";
import { ChartCard } from "@/components/charts/chart-card";
import { BarChart } from "@/components/charts/bar-chart";
import { LineChart } from "@/components/charts/line-chart";
import { Donut, DonutLegend } from "@/components/charts/donut";
import { HBarChart } from "@/components/charts/hbar-chart";

export default function ReportsPage() {
  const totalSessions = reports.statusBreakdown.reduce((s, d) => s + d.value, 0);
  const completed = reports.statusBreakdown.find((d) => d.key === "completed")?.value ?? 0;
  const completionRate = pct(completed, totalSessions);
  const avgMood = reports.moodTrend[reports.moodTrend.length - 1].value;
  const highRisk = reports.riskDistribution.find((d) => d.key === "high")?.value ?? 0;

  return (
    <div>
      <PageHeader
        eyebrow="یک ماه گذشته"
        title="گزارش‌ها و آمار"
        subtitle="تحلیل روند جلسات، وضعیت مراجعین و عملکرد تیم درمان برای تصمیم‌گیری بالینی و مدیریتی."
      />

      {/* KPIs */}
      <Stagger className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          label="جلسات این ماه"
          value={totalSessions}
          unit="جلسه"
          icon={CalendarCheck}
          tone="brand"
          spark={reports.sessionsPerWeek.map((d) => d.value)}
        />
        <StatCard
          label="نرخ تکمیل جلسات"
          value={completionRate}
          unit="٪"
          icon={TrendingUp}
          tone="positive"
          trend={{ value: "٪۴", dir: "up", good: true }}
          caption="نسبت به ماه گذشته"
        />
        <StatCard
          label="میانگین نمره خلق"
          value={avgMood}
          unit="از ۱۰۰"
          icon={Smile}
          tone="info"
          spark={reports.moodTrend.map((d) => d.value)}
        />
        <StatCard
          label="مراجعین پرخطر"
          value={highRisk}
          unit="نفر"
          icon={ShieldAlert}
          tone="danger"
          caption="نیازمند پایش نزدیک"
        />
      </Stagger>

      {/* Charts */}
      <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-2">
        <ChartCard
          eyebrow="حجم فعالیت"
          title="جلسات در هفته"
          insight="روند جلسات در دو هفته اخیر صعودی بوده و به بالاترین میزان هشت هفته گذشته رسیده است."
        >
          <BarChart
            data={reports.sessionsPerWeek}
            color="#2C5545"
            height={190}
            unit="جلسه در هفته"
          />
        </ChartCard>

        <ChartCard
          eyebrow="کیفیت اجرا"
          title="وضعیت جلسات این ماه"
          insight={`${toFa(completionRate)}٪ جلسات تکمیل شده‌اند؛ عدم حضور و لغو در مجموع کمتر از ${toFa(pct(reports.statusBreakdown.find((d) => d.key === "cancelled")!.value + reports.statusBreakdown.find((d) => d.key === "noshow")!.value, totalSessions))}٪ است.`}
        >
          <div className="flex flex-col items-center gap-6 sm:flex-row sm:justify-around">
            <Donut
              data={reports.statusBreakdown}
              centerValue={String(totalSessions)}
              centerLabel="کل جلسات"
            />
            <div className="w-full max-w-xs">
              <DonutLegend data={reports.statusBreakdown} />
            </div>
          </div>
        </ChartCard>

        <ChartCard
          eyebrow="اثربخشی درمان"
          title="روند خلق و پیشرفت مراجعین"
          legend={[
            { label: "میانگین خلق", color: "#5E9487" },
            { label: "میانگین پیشرفت", color: "#2C5545" },
          ]}
          insight="هم‌راستایی صعودی خلق و پیشرفت نشان می‌دهد مداخلات درمانی در مجموع اثربخش بوده‌اند."
        >
          <LineChart
            labels={reports.moodTrend.map((d) => d.label)}
            domain={[0, 100]}
            series={[
              { name: "خلق", color: "#5E9487", data: reports.moodTrend.map((d) => d.value) },
              { name: "پیشرفت", color: "#2C5545", data: reports.progressTrend.map((d) => d.value) },
            ]}
            height={190}
          />
        </ChartCard>

        <ChartCard
          eyebrow="ایمنی مراجعین"
          title="توزیع سطح ریسک"
          insight="بیشتر مراجعین در سطح ریسک پایین قرار دارند؛ گروه پرخطر باید در هر جلسه پایش شود."
        >
          <div className="flex flex-col items-center gap-6 sm:flex-row sm:justify-around">
            <Donut
              data={reports.riskDistribution}
              centerValue={`${toFa(pct(reports.riskDistribution.find((d) => d.key === "low")!.value, reports.riskDistribution.reduce((s, d) => s + d.value, 0)))}٪`}
              centerLabel="ریسک پایین"
            />
            <div className="w-full max-w-xs">
              <DonutLegend data={reports.riskDistribution} />
            </div>
          </div>
        </ChartCard>

        <ChartCard
          eyebrow="ظرفیت تیم"
          title="بار کاری مشاوران"
          insight="دکتر شریفی و دکتر احمدی نزدیک به سقف ظرفیت هفتگی هستند؛ توزیع مجدد مراجعین جدید پیشنهاد می‌شود."
        >
          <ul className="flex flex-col gap-4">
            {reports.consultantWorkload.map((c) => {
              const load = pct(c.a, c.b);
              const color = load >= 90 ? "#A6514A" : load >= 70 ? "#B07E33" : "#2C5545";
              return (
                <li key={c.label}>
                  <Meter
                    value={c.a}
                    max={c.b}
                    color={color}
                    label={c.label}
                    caption={`${toFa(c.a)} از ${toFa(c.b)} · ${toFa(load)}٪`}
                  />
                </li>
              );
            })}
          </ul>
        </ChartCard>

        <ChartCard
          eyebrow="مراقبت پیوسته"
          title="نرخ تکمیل پیگیری‌ها"
          legend={[{ label: "درصد تکمیل", color: "#3F7256" }]}
          insight="نرخ تکمیل پیگیری‌ها به ۸۸٪ رسیده که نشان‌دهنده انسجام بیشتر در مراقبت بین‌جلسه‌ای است."
        >
          <LineChart
            labels={reports.followupCompletion.map((d) => d.label)}
            domain={[60, 100]}
            series={[
              { name: "تکمیل", color: "#3F7256", data: reports.followupCompletion.map((d) => d.value) },
            ]}
            height={180}
          />
        </ChartCard>

        <ChartCard
          eyebrow="بار مراجعه"
          title="پرتکرارترین دسته‌های درمانی"
          insight="اضطراب فراگیر و افسردگی بیشترین سهم مراجعات را دارند و تمرکز اصلی خدمات کلینیک بر آن‌هاست."
        >
          <HBarChart data={reports.treatmentCategories} color="#2C5545" unit="نفر" />
        </ChartCard>

        <ChartCard
          eyebrow="ترکیب پرونده‌ها"
          title="توزیع وضعیت مراجعین"
          insight="سهم بالای مراجعین «در حال درمان» نشان‌دهنده جریان درمانی فعال و پایدار کلینیک است."
        >
          <div className="flex flex-col items-center gap-6 sm:flex-row sm:justify-around">
            <Donut
              data={reports.patientStatusDistribution}
              centerValue={String(
                reports.patientStatusDistribution.reduce((s, d) => s + d.value, 0),
              )}
              centerLabel="کل مراجعین"
            />
            <div className="w-full max-w-xs">
              <DonutLegend data={reports.patientStatusDistribution} />
            </div>
          </div>
        </ChartCard>

        <ChartCard
          eyebrow="روند بلندمدت"
          title="جلسات در ماه"
          insight="تیر هنوز در جریان است؛ روند فصلی نشان می‌دهد بهار پرمراجعه‌ترین دوره کلینیک بوده است."
          className="lg:col-span-2"
        >
          <BarChart
            data={reports.sessionsPerMonth}
            color="#5E9487"
            height={200}
            highlightIndex={reports.sessionsPerMonth.length - 1}
            unit="جلسه در ماه — تیر جاری است"
          />
        </ChartCard>
      </div>
    </div>
  );
}
