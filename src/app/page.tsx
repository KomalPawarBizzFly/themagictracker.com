import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import {
  ArrowRight,
  QrCode,
  Wrench,
  TrendingDown,
  ShieldCheck,
  Laptop,
  Building2,
  Factory,
  HeartPulse,
  GraduationCap,
  Landmark,
  Check,
  X,
  Lock,
  FileSpreadsheet,
  Mail,
  Code2,
  Smartphone,
  MapPin,
} from "lucide-react";
import { OverviewMockup } from "@/components/OverviewMockup";
import { LifecycleStackSection } from "@/components/LifecycleStackSection";
import { LifecycleStorySection } from "@/components/LifecycleStorySection";
import { BuiltForMovementSection } from "@/components/BuiltForMovementSection";
import { PricingSection } from "@/components/PricingSection";
import { FaqAccordion } from "@/components/FaqAccordion";
import { CtaSection } from "@/components/CtaSection";
import { DemoVideo } from "@/components/DemoVideo";
import { JsonLd } from "@/components/JsonLd";
import { CountUp, Reveal } from "@/components/MotionPrimitives";
import { HeroScene } from "@/components/HeroScene";
import { Magnetic, TimelineConnector } from "@/components/Interactive";
import { COMPARISON_ROWS, HOMEPAGE_FAQS, SITE_CONFIG } from "@/data/site";

export const metadata: Metadata = {
  title: "The Magic Tracker — Asset Tracking, Maintenance & Reporting",
  description:
    "Track equipment from purchase to write-off, schedule maintenance before it is due, and know who has what — with QR labels anyone can scan.",
  alternates: {
    canonical: "/",
  },
};

const HOW_IT_WORKS = [
  {
    step: "01",
    title: "Create your organization",
    desc: "Sign up, then add your departments and locations.",
    href: "/guides/create-organization",
  },
  {
    step: "02",
    title: "Add your assets",
    desc: "Import a spreadsheet or add assets one by one, and print QR labels.",
    href: "/guides/import-spreadsheet",
  },
  {
    step: "03",
    title: "Assign and track",
    desc: "Allocate assets to people and follow them through their lifecycle.",
    href: "/platform/allocations",
  },
  {
    step: "04",
    title: "Maintain and report",
    desc: "Schedule maintenance, handle repairs and export reports.",
    href: "/platform/preventive-maintenance",
  },
];

const INDUSTRIES = [
  {
    icon: Laptop,
    title: "IT departments",
    desc: "Laptops, monitors and peripherals across every employee and office.",
    points: ["Hardware lifecycle", "Warranty tracking", "On- and offboarding"],
    href: "/solutions/it-departments",
  },
  {
    icon: Building2,
    title: "Facilities",
    desc: "Furniture, HVAC, electrical and shared workspace equipment.",
    points: ["Vendor coordination", "Multiple locations", "Preventive schedules"],
    href: "/solutions/facilities",
  },
  {
    icon: Factory,
    title: "Manufacturing",
    desc: "Machinery, tools and production equipment with a full service record.",
    points: ["Service history", "Spare-parts stock", "Audit-ready logs"],
    href: "/solutions/manufacturing",
  },
  {
    icon: HeartPulse,
    title: "Healthcare",
    desc: "Medical devices, calibration schedules and inventory with a complete trail.",
    points: ["Calibration schedules", "Serial tracing", "Change history"],
    href: "/solutions/healthcare",
  },
  {
    icon: GraduationCap,
    title: "Education",
    desc: "Classroom, lab and library equipment across campuses.",
    points: ["Multi-campus", "Staff allocations", "Bulk QR labels"],
    href: "/solutions/education",
  },
  {
    icon: Landmark,
    title: "Finance & audit",
    desc: "Valuations, depreciation and a record of every transaction.",
    points: ["Depreciation", "Cost reporting", "CSV & Excel exports"],
    href: "/solutions/finance-audit",
  },
];

const INTEGRATIONS = [
  { icon: QrCode, name: "QR labels", meta: "Print and scan, built in", href: "/features/qr-label-generation" },
  { icon: Smartphone, name: "Browser scanning", meta: "Any phone, nothing to install", href: "/features/browser-qr-scanning" },
  { icon: Smartphone, name: "Android app", meta: "Faster scanning and photos", href: "/get-the-app" },
  { icon: FileSpreadsheet, name: "Excel & CSV", meta: "Import and export", href: "/integrations/excel-csv" },
  { icon: Mail, name: "Email", meta: "Gmail or your own SMTP", href: "/integrations/custom-smtp" },
  { icon: FileSpreadsheet, name: "PDF reports", meta: "Monthly reports by email", href: "/analytics/scheduled-pdf-excel-reports" },
  { icon: Code2, name: "REST API", meta: "With API keys", href: "/integrations/rest-api" },
  { icon: MapPin, name: "Multiple locations", meta: "Sites, floors, rooms", href: "/features/locations-hierarchy" },
];

const SECURITY_PILLARS = [
  {
    title: "Separated by organization",
    desc: "Every request is checked on our server against your organization — nobody sees another company's data.",
  },
  {
    title: "Hashed passwords",
    desc: "Passwords are stored as bcrypt hashes, never in plain text.",
  },
  {
    title: "Role-based access",
    desc: "Admins, managers, staff, technicians and auditors each see what their role allows.",
  },
  {
    title: "Full audit trail",
    desc: "Every change is recorded with who made it and when.",
  },
  {
    title: "Encrypted connections",
    desc: "The app and the API are served over HTTPS.",
  },
  {
    title: "Your data, exportable",
    desc: "Export your records to CSV or Excel whenever you need them.",
  },
];

export default function HomePage() {
  const orgSchema = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: SITE_CONFIG.name,
    applicationCategory: "BusinessApplication",
    operatingSystem: "Web, Android",
    url: SITE_CONFIG.domain,
    description:
      "Every asset your organization owns, in one place. Track equipment from purchase to write-off, schedule maintenance before it is due, and know who has what — with QR labels anyone can scan.",
    provider: {
      "@type": "Organization",
      name: SITE_CONFIG.name,
      url: SITE_CONFIG.domain,
      email: SITE_CONFIG.supportEmail,
    },
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: HOMEPAGE_FAQS.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.a,
      },
    })),
  };

  return (
    <>
      <JsonLd data={orgSchema} />
      <JsonLd data={faqSchema} />
      {/* 1. HERO SECTION */}
      <section className="relative isolate overflow-hidden pt-12 pb-16 lg:pt-20 lg:pb-24 hero-surface">
        <div className="aurora" aria-hidden="true" />
        <div className="relative z-10 container-x grid grid-cols-1 lg:grid-cols-12 xl:grid-cols-[minmax(0,36rem)_minmax(0,1fr)] gap-12 items-center">
          <div className="lg:col-span-6 xl:col-span-1 space-y-6">
            <span className="eyebrow-pill text-[13px] stagger-rise" style={{ "--i": 0 } as React.CSSProperties}>
              <span className="eyebrow-dot" />
              Asset tracking, maintenance &amp; reporting
            </span>

            <h1 className="font-display hero-h1 font-bold text-[var(--text-primary)] stagger-rise" style={{ "--i": 1, fontSize: "clamp(2.6rem, 4.6vw, 4.25rem)" } as React.CSSProperties}>
              Every asset your organization owns,{" "}
              <span className="text-gradient inline-block">in one place.</span>
            </h1>

            <p className="hero-lead text-[var(--text-secondary)] stagger-rise" style={{ "--i": 2 } as React.CSSProperties}>
              Track equipment from purchase to write-off, schedule maintenance before it is due, and
              know who has what — with QR labels anyone can scan.
            </p>

            <div className="flex flex-wrap items-center gap-3.5 pt-1 stagger-rise" style={{ "--i": 3 } as React.CSSProperties}>
              <Magnetic>
                <Link href="/signup" className="btn-primary btn-shine group">
                  Get started free
                  <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                </Link>
              </Magnetic>
              <a href="#pricing" className="btn-secondary">
                See pricing
              </a>
            </div>

            <ul className="flex flex-wrap gap-2.5 pt-2 stagger-rise" style={{ "--i": 4 } as React.CSSProperties}>
              {[
                { icon: QrCode, label: "QR labels" },
                { icon: Wrench, label: "Maintenance" },
                { icon: TrendingDown, label: "Depreciation" },
                { icon: ShieldCheck, label: "Role-based access" },
              ].map((chip) => (
                <li
                  key={chip.label}
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[var(--bg-muted)] border border-[var(--border-subtle)] text-[13px] font-medium text-[var(--text-primary)]"
                >
                  <chip.icon className="w-4 h-4 text-[var(--accent-deep)]" />
                  {chip.label}
                </li>
              ))}
            </ul>

            <p className="text-[13px] text-[var(--text-muted)] stagger-rise" style={{ "--i": 5 } as React.CSSProperties}>
              Free plan available · No credit card required
            </p>
          </div>

          <div className="min-w-0 lg:col-span-6 xl:col-span-1 md:px-6 md:py-10 lg:p-0">
            <HeroScene>
              <OverviewMockup />
            </HeroScene>
          </div>
        </div>
      </section>

      {/* 2. CAPABILITY WASH */}
      <section className="surface-tint py-8">
        <div className="container-x grid grid-cols-2 lg:grid-cols-4 gap-6 text-center sm:text-left">
          {[
            { label: "Setup time", value: "Same afternoon", sub: "Import CSV or Excel and start" },
            { label: "QR scanning", value: "Any phone camera", sub: "Plus dedicated Android field app" },
            { label: "Platform scope", value: "26+ modules", count: 26, countSuffix: "+ modules", sub: "Register to depreciation & audits" },
            { label: "Beginner plan", value: "Free forever", sub: "No contract or credit card" },
          ].map((stat, idx) => (
            <Reveal key={stat.label} delayMs={idx * 60} className="space-y-1">
              <div className="text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                {stat.label}
              </div>
              <div className="font-display text-xl sm:text-2xl font-extrabold text-[var(--text-primary)]">
                {"count" in stat && stat.count ? (
                  <CountUp end={stat.count} suffix={stat.countSuffix} durationMs={900} />
                ) : (
                  stat.value
                )}
              </div>
              <div className="text-sm text-[var(--text-secondary)]">{stat.sub}</div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* 3. STICKY STACKING LIFECYCLE SECTION ("Everything an asset goes through") */}
      <LifecycleStackSection />

      {/* 4. SCROLLYTELLING LIFECYCLE / OPERATIONS / WORKFLOW */}
      <LifecycleStorySection />

      {/* 5. BUILT FOR MOVEMENT BENTO */}
      <BuiltForMovementSection />

      {/* 5. HOW IT WORKS — centred step timeline */}
      <section id="how-it-works" className="surface-tint py-20 lg:py-28">
        <div className="container-x">
          <Reveal className="text-center max-w-[720px] mx-auto mb-14 space-y-3">
            <span className="eyebrow-pill">
              <span className="eyebrow-dot" />
              How it works
            </span>
            <h2 className="font-display section-h2 text-[var(--text-primary)]">
              Set up in an afternoon
            </h2>
            <p className="section-lead text-[var(--text-secondary)]">
              Most organizations are tracking assets the same day.
            </p>
          </Reveal>

          <div className="relative">
            <TimelineConnector className="absolute left-[12.5%] right-[12.5%] top-[1.6875rem] hidden lg:block" />
            <ol className="relative z-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-4 sm:gap-y-10">
              {HOW_IT_WORKS.map((item, idx) => (
                <li key={item.step}>
                  <Reveal delayMs={idx * 60} className="h-full">
                    <Link
                      href={item.href}
                      className="group flex h-full gap-4 rounded-2xl py-2 sm:flex-col sm:items-center sm:text-center sm:px-3 sm:py-0"
                    >
                      <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-[image:var(--grad-brand)] font-mono text-base font-bold text-white ring-8 ring-[var(--surface-tint)] transition-transform duration-200 group-hover:-translate-y-[3px] motion-reduce:transition-none motion-reduce:group-hover:translate-y-0">
                        <span className="sr-only">Step </span>
                        {item.step}
                      </span>
                      <span className="block space-y-2">
                        <h3 className="font-display card-h3 text-[var(--text-primary)] group-hover:text-[var(--accent-deep)] transition-colors">
                          {item.title}
                        </h3>
                        <span className="block text-[15px] text-[var(--text-secondary)] leading-relaxed sm:max-w-[17rem] sm:mx-auto">
                          {item.desc}
                        </span>
                      </span>
                    </Link>
                  </Reveal>
                </li>
              ))}
            </ol>
          </div>

          {/* Hidden until the real recording is added (docs/product-demo-video.md). */}
          <DemoVideo />
        </div>
      </section>

      {/* 6. SOLUTIONS BY INDUSTRY — editorial split with a ruled directory */}
      <section id="solutions" className="py-20 lg:py-28">
        <div className="container-x grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          <Reveal className="lg:col-span-5 lg:sticky lg:top-28 space-y-3">
            <span className="eyebrow-pill">
              <span className="eyebrow-dot" />
              Solutions
            </span>
            <h2 className="font-display section-h2 text-balance text-[var(--text-primary)]">
              Built for every team that manages physical equipment
            </h2>
          </Reveal>

          <Reveal delayMs={60} className="lg:col-span-7">
          <ul className="border-t border-[var(--border-strong)]">
            {INDUSTRIES.map((ind) => (
              <li key={ind.title} className="border-b border-[var(--border-strong)]">
                  <Link
                    href={ind.href}
                    className="group grid grid-cols-[auto_minmax(0,1fr)] md:grid-cols-[auto_minmax(0,1fr)_11.5rem_auto] items-center gap-x-5 gap-y-3 py-6 px-1 sm:px-4 transition-colors duration-200 hover:bg-[var(--bg-muted)] motion-reduce:transition-none"
                  >
                    <span className="self-start md:self-center w-11 h-11 rounded-xl bg-[var(--accent-soft)] text-[var(--accent-deep)] flex items-center justify-center">
                      <ind.icon className="w-5 h-5" />
                    </span>
                    <div className="space-y-1">
                      <h3 className="font-display card-h3 text-[var(--text-primary)] group-hover:text-[var(--accent-deep)] transition-colors">
                        {ind.title}
                      </h3>
                      <p className="text-[15px] text-[var(--text-secondary)] leading-relaxed">{ind.desc}</p>
                    </div>
                    <ul className="col-start-2 md:col-start-auto flex flex-wrap gap-x-4 gap-y-1.5 md:flex-col">
                      {ind.points.map((pt) => (
                        <li key={pt} className="flex items-center gap-2 text-sm font-medium text-[var(--text-primary)]">
                          <Check className="w-3.5 h-3.5 shrink-0 text-[var(--accent-deep)]" />
                          {pt}
                        </li>
                      ))}
                    </ul>
                    <ArrowRight className="hidden md:block w-5 h-5 text-[var(--text-muted)] transition-transform duration-200 group-hover:translate-x-1 group-hover:text-[var(--accent-deep)] motion-reduce:transition-none" />
                  </Link>
              </li>
            ))}
          </ul>
          </Reveal>
        </div>
      </section>

      {/* 7. INTEGRATIONS & CONNECTIVITY — centred, one connected panel */}
      <section className="surface-tint py-16 lg:py-24">
        <div className="container-x">
          <Reveal className="text-center max-w-[900px] mx-auto mb-12 space-y-3">
            <span className="eyebrow-pill">
              <span className="eyebrow-dot" />
              Connectivity
            </span>
            <h2 className="font-display section-h2 text-balance text-[var(--text-primary)]">
              QR scanning, spreadsheets, email &amp; REST API
            </h2>
          </Reveal>

          <Reveal delayMs={60}>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-px overflow-hidden rounded-3xl border border-[var(--border-subtle)] bg-[var(--border-subtle)]">
            {INTEGRATIONS.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="group flex flex-col items-center text-center gap-3 px-3 py-7 sm:py-9 bg-[var(--bg-card)] transition-colors duration-200 hover:bg-[var(--bg-muted)] focus-visible:-outline-offset-4 motion-reduce:transition-none"
              >
                <span className="w-12 h-12 rounded-2xl bg-[var(--accent-soft)] text-[var(--accent-deep)] flex items-center justify-center transition-colors duration-200 group-hover:bg-[var(--acc-fill)] group-hover:text-[var(--acc-fill-fg)] motion-reduce:transition-none">
                  <item.icon className="w-5 h-5" />
                </span>
                <span className="block">
                  <span className="block text-[15px] font-bold text-[var(--text-primary)] group-hover:text-[var(--accent-deep)]">
                    {item.name}
                  </span>
                  <span className="block text-sm text-[var(--text-muted)]">{item.meta}</span>
                </span>
              </Link>
            ))}
          </div>

          </Reveal>

          <div className="mt-8 text-center">
            <Link href="/integrations" className="text-sm font-semibold text-[var(--accent-deep)] link-underline inline-flex items-center gap-1">
              Explore all 25 integration pages <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* 8. SECURITY & DATA PROTECTION — brand-navy feature panel */}
      <section className="py-16 lg:py-24">
        <div className="container-x">
          <div className="rounded-3xl bg-[#0a1d3c] border border-white/10 px-6 py-12 sm:px-10 lg:px-16 lg:py-16">
            <Reveal className="text-center max-w-[900px] mx-auto space-y-4">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-[13px] font-semibold text-[#3dd598]">
                <Lock className="w-3.5 h-3.5" />
                Security &amp; Privacy
              </span>
              <h2 className="font-display section-h2 text-white">
                Organization-isolated by design
              </h2>
              <p className="section-lead max-w-[720px] mx-auto text-slate-300">
                Your organization&apos;s data is only ever served to members of your organization,
                checked on our server for every request.
              </p>
            </Reveal>

            <Reveal delayMs={60}>
            <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-8">
              {SECURITY_PILLARS.map((sec) => (
                <div key={sec.title} className="h-full border-t border-white/15 pt-5 space-y-2">
                    <h3 className="font-display card-h4 text-white flex items-center gap-2.5">
                      <ShieldCheck className="w-4 h-4 shrink-0 text-[#3dd598]" />
                      {sec.title}
                    </h3>
                    <p className="text-[15px] text-slate-300 leading-relaxed">{sec.desc}</p>
                </div>
              ))}
            </div>
            </Reveal>

            <div className="mt-10 text-center">
              <Link
                href="/security"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#3dd598] link-underline"
              >
                Read security architecture <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 9. COMPARISON MATRIX */}
      <section id="comparison" className="surface-tint py-16 lg:py-24">
        <div className="container-x">
          <Reveal className="text-center max-w-[760px] mx-auto mb-10 space-y-3">
            <span className="eyebrow-pill">
              <span className="eyebrow-dot" />
              Comparison
            </span>
            <h2 className="font-display section-h2 text-[var(--text-primary)]">
              Better than a spreadsheet, lighter than a CMMS
            </h2>
            <p className="section-lead text-[var(--text-secondary)]">
              Spreadsheets cost nothing but remember nothing. Maintenance suites do everything but
              take months to roll out. We sit in between.
            </p>
          </Reveal>

          <Reveal>
          <div className="max-w-[1100px] mx-auto bg-white border border-[var(--border-subtle)] rounded-2xl overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[640px]">
              <thead>
                <tr className="border-b border-[var(--border-subtle)] bg-[var(--bg-section)]">
                  <th className="py-4 px-6 text-xs font-bold uppercase tracking-wider text-[var(--text-muted)]">
                    Capability
                  </th>
                  <th className="py-4 px-5 text-sm font-extrabold text-[var(--accent-deep)] text-center bg-[var(--accent-soft)]/50">
                    The Magic Tracker
                  </th>
                  <th className="py-4 px-5 text-sm font-bold text-[var(--text-secondary)] text-center">
                    Spreadsheets
                  </th>
                  <th className="py-4 px-5 text-sm font-bold text-[var(--text-secondary)] text-center">
                    Typical CMMS
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--border-subtle)]">
                {COMPARISON_ROWS.map((row) => (
                  <tr key={row.capability} className="transition-colors duration-200 hover:bg-[var(--bg-muted)] motion-reduce:transition-none">
                    <td className="py-4 px-6">
                      <div className="text-[15px] font-semibold text-[var(--text-primary)]">{row.capability}</div>
                      <div className="text-[13.5px] text-[var(--text-muted)] mt-0.5">{row.detail}</div>
                    </td>
                    <td className="py-4 px-5 text-center bg-[var(--accent-soft)]/20">
                      <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-[var(--accent-soft)] text-[var(--accent-deep)]">
                        <Check className="w-4 h-4" />
                      </span>
                    </td>
                    <td className="py-4 px-5 text-center">
                      {row.sheets ? (
                        <Check className="w-4 h-4 text-[var(--text-muted)] mx-auto" />
                      ) : (
                        <X className="w-4 h-4 text-[var(--text-muted)]/40 mx-auto" />
                      )}
                    </td>
                    <td className="py-4 px-5 text-center">
                      {row.cmms ? (
                        <Check className="w-4 h-4 text-[var(--text-muted)] mx-auto" />
                      ) : (
                        <X className="w-4 h-4 text-[var(--text-muted)]/40 mx-auto" />
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          </Reveal>
        </div>
      </section>

      {/* 10. PRICING */}
      <section id="pricing" className="py-16 lg:py-24">
        <div className="container-x">
          <Reveal className="text-center max-w-[720px] mx-auto mb-10 space-y-3">
            <span className="eyebrow-pill">
              <span className="eyebrow-dot" />
              Pricing
            </span>
            <h2 className="font-display section-h2 text-[var(--text-primary)]">
              Simple plans that grow with you
            </h2>
            <p className="section-lead text-[var(--text-secondary)]">
              Start free. Upgrade when you need more assets, more people or more features.
            </p>
          </Reveal>

          <PricingSection />
        </div>
      </section>

      {/* 11. FAQ */}
      <section id="faq" className="surface-tint py-16 lg:py-24">
        <div className="container-x">
          <div className="max-w-[780px] mx-auto">
            <Reveal className="text-center mb-10 space-y-3">
              <span className="eyebrow-pill">
                <span className="eyebrow-dot" />
                FAQ
              </span>
              <h2 className="font-display section-h2 text-[var(--text-primary)]">
                Frequently asked questions
              </h2>
              <p className="section-lead text-[var(--text-secondary)]">
                Can&apos;t find what you&apos;re looking for?{" "}
                <Link href="/contact" className="font-semibold text-[var(--accent-deep)] link-underline">
                  Contact our support team
                </Link>
                .
              </p>
            </Reveal>

            <Reveal delayMs={60}>
              <FaqAccordion items={HOMEPAGE_FAQS} />
            </Reveal>
          </div>
        </div>
      </section>

      {/* 12. FINAL CTA */}
      <CtaSection />
    </>
  );
}
