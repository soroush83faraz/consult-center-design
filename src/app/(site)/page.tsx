"use client";

import {
  HeartHandshake,
  Stethoscope,
  Lock,
  Activity,
  MonitorSmartphone,
  ClipboardList,
} from "lucide-react";
import { AnimatedNumber } from "@/components/ui/animated-number";
import { services } from "@/lib/data/services";
import { faqs } from "@/lib/data/faqs";
import { consultants } from "@/lib/data/consultants";
import { clinicStats } from "@/lib/data/clinic";

import { Hero } from "@/components/public/hero";
import { SectionHeader } from "@/components/public/section-header";
import { ServiceCard } from "@/components/public/service-card";
import { PublicConsultantCard } from "@/components/public/consultant-card";
import { TrustFeature } from "@/components/public/trust-feature";
import { ProcessTimeline } from "@/components/public/process-timeline";
import { ReviewsSection } from "@/components/public/reviews-section";
import { FaqAccordion } from "@/components/public/faq-accordion";
import { ContactCard } from "@/components/public/contact-card";
import { ContactForm } from "@/components/public/contact-form";
import { CtaSection } from "@/components/public/cta-section";

const TRUST = [
  { icon: HeartHandshake, title: "فضای امن و بدون قضاوت", description: "جایی که می‌توانید بدون نگرانی از قضاوت، آزادانه حرف بزنید و شنیده شوید." },
  { icon: Stethoscope, title: "مشاوران متخصص و باتجربه", description: "تیمی از روان‌شناسان و روان‌پزشکان دارای صلاحیت، برای هر نیاز مشاور مناسب." },
  { icon: Lock, title: "حفظ محرمانگی اطلاعات", description: "هر آنچه در جلسه گفته می‌شود میان شما و مشاورتان محرمانه می‌ماند." },
  { icon: Activity, title: "پیگیری منظم روند جلسات", description: "روند بهبود شما جلسه‌به‌جلسه ثبت و با دقت دنبال می‌شود." },
  { icon: MonitorSmartphone, title: "جلسات آنلاین و حضوری", description: "از هر جا که هستید، به همان کیفیت مشاوره دسترسی خواهید داشت." },
  { icon: ClipboardList, title: "برنامه درمانی متناسب با شما", description: "مسیر درمان بر اساس نیاز و شرایط هر فرد طراحی و در طول زمان بازبینی می‌شود." },
];

const STEPS = [
  { title: "ثبت درخواست یا تماس اولیه", description: "فرم رزرو را پر می‌کنید یا تماس می‌گیرید؛ همین‌جا مسیر شروع می‌شود." },
  { title: "انتخاب مشاور مناسب", description: "متناسب با نیازتان مشاور را پیشنهاد می‌دهیم؛ انتخاب نهایی با خودتان است." },
  { title: "جلسه ارزیابی اولیه", description: "در اولین جلسه با آرامش به شرایط شما گوش می‌دهیم و مسیر را ترسیم می‌کنیم." },
  { title: "شروع درمان و پیگیری منظم", description: "جلسات ادامه پیدا می‌کند و روند شما به‌صورت منظم دنبال می‌شود." },
];

export default function HomePage() {
  return (
    <>
      <Hero />

      {/* Stats band */}
      <section className="border-y border-line bg-surface">
        <div className="mx-auto grid max-w-[1200px] grid-cols-2 gap-6 px-4 py-10 sm:px-6 lg:grid-cols-4 lg:px-8">
          {clinicStats.map((s) => (
            <div key={s.id} className="text-center">
              <p className="font-display text-4xl font-bold text-brand-600">
                <AnimatedNumber value={s.value} className="tnum" />
                <span className="text-2xl text-brand-400"> {s.suffix}</span>
              </p>
              <p className="mt-1 text-xs text-ink-muted sm:text-sm">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Services */}
      <section id="services" className="scroll-mt-20 py-16 sm:py-24">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="خدمات ما"
            title="هر مسیر، همراهیِ خودش را دارد"
            lead="از مشاوره فردی تا زوج‌درمانی و همراهی در بحران؛ خدماتی که متناسب با نیاز شما انتخاب می‌شوند."
          />
          <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {services.map((s, i) => (
              <ServiceCard key={s.id} service={s} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* Why us / Trust */}
      <section className="scroll-mt-20 border-y border-line bg-surface py-16 sm:py-24">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="چرا آرام"
            title="همراهی‌ای که می‌توانید به آن اعتماد کنید"
            lead="انتخاب یک مرکز مشاوره یعنی سپردن بخشی از خصوصی‌ترین لحظه‌ها؛ ما این اعتماد را جدی می‌گیریم."
          />
          <div className="mt-12 grid grid-cols-1 gap-x-8 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
            {TRUST.map((t, i) => (
              <TrustFeature key={t.title} {...t} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* Consultants */}
      <section id="consultants" className="scroll-mt-20 py-16 sm:py-24">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="تیم آرام"
            title="با مشاوران ما آشنا شوید"
            lead="هر یک از مشاوران آرام، در حوزه‌ای تخصص دارند تا شما را به مناسب‌ترین همراه برسانیم."
          />
          <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {consultants.map((c, i) => (
              <PublicConsultantCard key={c.id} consultant={c} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="scroll-mt-20 border-y border-line bg-surface py-16 sm:py-24">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="مسیر همراهی"
            title="شروع کار ساده است"
            lead="از اولین تماس تا شروع درمان، در هر قدم کنار شما هستیم."
          />
          <div className="mt-14">
            <ProcessTimeline steps={STEPS} />
          </div>
        </div>
      </section>

      {/* Reviews */}
      <section id="reviews" className="scroll-mt-20 py-16 sm:py-24">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="تجربه مراجعین"
            title="آنچه دیگران گفته‌اند"
            lead="نظرها با حفظ حریم خصوصی و تنها با نام یا حروف اول منتشر می‌شوند."
          />
          <div className="mt-12">
            <ReviewsSection />
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="scroll-mt-20 border-y border-line bg-surface py-16 sm:py-24">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="پرسش‌های رایج"
            title="هر آنچه خوب است پیش از شروع بدانید"
          />
          <div className="mt-10">
            <FaqAccordion items={faqs} />
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="scroll-mt-20 py-16 sm:py-24">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="تماس با ما"
            title="برای شروع، همین‌جا هستیم"
            lead="فرم زیر را پر کنید یا مستقیم با ما در تماس باشید؛ در ساعات کاری پاسخ‌گوی شما هستیم."
          />
          <div className="mt-12 grid gap-6 lg:grid-cols-[1fr_380px] lg:items-start">
            <ContactForm />
            <ContactCard />
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="pb-20">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <CtaSection />
        </div>
      </section>
    </>
  );
}
