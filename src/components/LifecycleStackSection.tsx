"use client";

import React, { useEffect, useRef, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Box,
  Check,
  ClipboardCheck,
  ClipboardList,
  FileText,
  Package,
  QrCode,
  RotateCcw,
  Users,
  Wrench,
} from "lucide-react";
import { Reveal, usePrefersReducedMotion } from "./MotionPrimitives";

interface Module {
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  desc: string;
  chips: string[];
  href: string;
  panelTitle: string;
  rows: string[][];
}

const MODULES = {
  register: {
    icon: Box,
    title: "Asset register",
    desc: "Every asset from purchase to disposal: tags, categories, brands, locations and live status, with bulk import and export.",
    chips: ["Tags & QR labels", "Custom fields", "CSV & Excel import"],
    href: "/platform/asset-register",
    panelTitle: "Assets",
    rows: [
      ["LAP-0412", "ThinkPad T14", "Allocated"],
      ["MON-0118", "Dell U2723QE", "Available"],
      ["PRN-0004", "HP LaserJet", "In service"],
    ],
  },
  allocations: {
    icon: Users,
    title: "Allocations",
    desc: "Assign assets to people and departments, see who holds what, and keep a full history of every hand-over and return.",
    chips: ["Hand-over records", "Return check-in", "Department view"],
    href: "/platform/allocations",
    panelTitle: "Who holds what",
    rows: [
      ["Priya S.", "Finance", "2 assets"],
      ["Omar K.", "IT", "3 assets"],
      ["Lena M.", "Operations", "1 asset"],
    ],
  },
  maintenance: {
    icon: Wrench,
    title: "Preventive maintenance",
    desc: "Schedule service, assign technicians and get reminded before anything is overdue.",
    chips: ["Recurring schedules", "Technician assignment", "Overdue alerts"],
    href: "/platform/preventive-maintenance",
    panelTitle: "Coming up",
    rows: [
      ["Printer service", "Monthly", "In 2 days"],
      ["HVAC filters", "Every 3 months", "In 5 days"],
      ["UPS battery test", "Every 6 months", "In 9 days"],
    ],
  },
  repairs: {
    icon: ClipboardCheck,
    title: "Repairs",
    desc: "Log repair requests by priority, approve estimates, track vendors and costs from request to completion.",
    chips: ["Priority levels", "Estimate approval", "Vendor & cost tracking"],
    href: "/platform/repairs",
    panelTitle: "Repair queue",
    rows: [
      ["Cracked screen", "High", "Awaiting approval"],
      ["Fan noise", "Medium", "In progress"],
      ["Loose hinge", "Low", "Completed"],
    ],
  },
  consumables: {
    icon: Package,
    title: "Consumables",
    desc: "Stock levels, low-stock alerts, cost per unit and department usage across every location.",
    chips: ["Stock levels", "Low-stock alerts", "Usage by department"],
    href: "/platform/consumables",
    panelTitle: "Stock",
    rows: [
      ["Toner cartridges", "12 left", "Reorder at 10"],
      ["A4 paper boxes", "40 left", "Reorder at 15"],
      ["Label rolls", "8 left", "Reorder at 10"],
    ],
  },
  recovery: {
    icon: RotateCcw,
    title: "Recovery",
    desc: "Record losses and damage, follow the investigation, and track what was recovered.",
    chips: ["Incident reports", "Investigation status", "Recovered amounts"],
    href: "/platform/recovery",
    panelTitle: "Incidents",
    rows: [
      ["Lost laptop", "Reported", "Investigating"],
      ["Damaged projector", "Insurance claim", "Resolved"],
      ["Missing tablet", "Open", "Investigating"],
    ],
  },
  qr: {
    icon: QrCode,
    title: "QR labels & scanning",
    desc: "Generate scannable QR labels for single assets or in batches. Anyone can scan a label with their phone camera, with nothing to install.",
    chips: ["Batch label printing", "Browser scanning", "Android app"],
    href: "/features/qr-label-generation",
    panelTitle: "Label actions",
    rows: [
      ["Single label", "One asset", "Print"],
      ["Batch labels", "A room or office", "Print"],
      ["Phone camera", "Opens the asset", "Scan"],
    ],
  },
  audits: {
    icon: ClipboardList,
    title: "Field audits",
    desc: "Run scheduled audit cycles and verify physical assets via QR scan.",
    chips: ["Audit cycles", "QR verification", "Discrepancies"],
    href: "/platform/field-audits",
    panelTitle: "Audit cycle",
    rows: [
      ["LAP-0412", "ThinkPad T14", "Verified"],
      ["MON-0118", "Dell U2723QE", "Verified"],
      ["PRN-0004", "HP LaserJet", "Remaining"],
    ],
  },
  reports: {
    icon: FileText,
    title: "Lifecycle reports",
    desc: "Analyze asset progression from acquisition through allocation to retirement. Reports can also be scheduled as PDF and Excel email attachments.",
    chips: ["Scheduled delivery", "PDF", "Excel"],
    href: "/analytics/lifecycle-reports",
    panelTitle: "Scheduled delivery",
    rows: [
      ["Daily", "PDF & Excel", "Scheduled"],
      ["Weekly", "PDF & Excel", "Scheduled"],
      ["Monthly", "PDF & Excel", "Scheduled"],
    ],
  },
} satisfies Record<string, Module>;

const STAGES: { id: string; title: string; short: string; modules: Module[] }[] = [
  { id: "registration", title: "Asset registration", short: "Register", modules: [MODULES.register] },
  { id: "qr", title: "QR identification", short: "Identify", modules: [MODULES.qr] },
  { id: "allocation", title: "Allocation and tracking", short: "Allocate", modules: [MODULES.allocations] },
  { id: "maintenance", title: "Maintenance and repairs", short: "Maintain", modules: [MODULES.maintenance, MODULES.repairs] },
  { id: "audits", title: "Audits and reporting", short: "Audit", modules: [MODULES.audits, MODULES.reports] },
  { id: "lifecycle", title: "Asset lifecycle management", short: "Manage", modules: [MODULES.consumables, MODULES.recovery] },
];

/* "static" is the server and no-JavaScript layout: every stage stacked, nothing hidden. */
type Mode = "static" | "tabs" | "pinned";

/* Below this height even the compact preview cannot be pinned, so tabs are used. */
const DESKTOP = "(min-width: 1024px) and (min-height: 520px)";
function subscribeDesktop(cb: () => void) {
  const mq = window.matchMedia(DESKTOP);
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
}
const getMode = (): Mode => (window.matchMedia(DESKTOP).matches ? "pinned" : "tabs");
const getServerMode = (): Mode => "static";

const focusRing = "outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]";
const step = (i: number) => String(i + 1).padStart(2, "0");

/* Example data for one module. `compact` tightens the pinned preview on short screens. */
function Panel({ module, compact = false }: { module: Module; compact?: boolean }) {
  const short = (classes: string) => (compact ? classes : "");
  return (
    <div
      className={`rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-section)] p-4 ${short("[@media(max-height:720px)]:p-2.5")}`}
    >
      <div className={`flex items-center justify-between gap-3 px-1 pb-2.5 ${short("[@media(max-height:720px)]:pb-1.5")}`}>
        <span className="text-[15px] font-bold text-[var(--text-primary)]">{module.panelTitle}</span>
        <span className="shrink-0 rounded-full border border-dashed border-[var(--border-strong)] px-2 py-0.5 text-[11px] font-semibold text-[var(--text-muted)]">
          Example data
        </span>
      </div>
      <ul className={`space-y-2 ${short("[@media(max-height:720px)]:space-y-1")}`}>
        {module.rows.map(([name, detail, status]) => (
          <li
            key={name}
            className={`flex flex-wrap items-center justify-between gap-x-3 gap-y-1 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] px-3 py-2 text-sm ${short("[@media(max-height:720px)]:py-1")}`}
          >
            <span
              className={`min-w-0 ${short("[@media(max-height:720px)]:flex [@media(max-height:720px)]:flex-wrap [@media(max-height:720px)]:items-baseline [@media(max-height:720px)]:gap-x-2")}`}
            >
              <span className="block font-mono font-semibold text-[var(--text-primary)]">{name}</span>
              <span className="block text-xs text-[var(--text-secondary)]">{detail}</span>
            </span>
            <span className="whitespace-nowrap rounded-full bg-[var(--bg-muted)] px-2.5 py-0.5 text-xs font-semibold text-[var(--text-secondary)]">
              {status}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function ModuleText({ module }: { module: Module }) {
  const Icon = module.icon;
  return (
    <div className="space-y-3">
      <h4 className="flex items-center gap-3">
        <span className="grid size-10 shrink-0 place-items-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-muted)] text-[var(--accent-deep)]">
          <Icon className="size-5" />
        </span>
        <Link
          href={module.href}
          className={`${focusRing} group inline-flex items-center gap-2 rounded text-xl font-bold text-[var(--text-primary)] transition-colors hover:text-[var(--accent-deep)] motion-reduce:transition-none`}
        >
          {module.title}
          <ArrowRight
            aria-hidden="true"
            className="size-4 shrink-0 text-[var(--accent-deep)] transition-transform group-hover:translate-x-0.5 motion-reduce:transition-none"
          />
        </Link>
      </h4>
      <p className="max-w-[56ch] text-base leading-relaxed text-[var(--text-secondary)]">{module.desc}</p>
      <ul className="flex flex-wrap gap-2">
        {module.chips.map((chip) => (
          <li
            key={chip}
            className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-card)] px-3 py-1 text-sm font-medium text-[var(--text-primary)]"
          >
            <Check aria-hidden="true" className="size-3.5 text-[var(--accent-deep)]" />
            {chip}
          </li>
        ))}
      </ul>
    </div>
  );
}

export function LifecycleStackSection() {
  const mode = useSyncExternalStore(subscribeDesktop, getMode, getServerMode);
  const reduced = usePrefersReducedMotion();
  const [active, setActive] = useState(0);
  const stageRefs = useRef<(HTMLElement | null)[]>([]);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  /* Pinned layout: the stage crossing the middle of the screen is the active one. */
  useEffect(() => {
    if (mode !== "pinned") return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(Number((entry.target as HTMLElement).dataset.index));
        }
      },
      { rootMargin: "-50% 0px -50% 0px" }
    );
    stageRefs.current.forEach((el) => el && observer.observe(el));
    return () => observer.disconnect();
  }, [mode]);

  const goTo = (i: number) => {
    setActive(i);
    stageRefs.current[i]?.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "center" });
  };

  const onTabKey = (e: React.KeyboardEvent, i: number) => {
    const last = STAGES.length - 1;
    const next =
      e.key === "ArrowRight" ? (i === last ? 0 : i + 1)
      : e.key === "ArrowLeft" ? (i === 0 ? last : i - 1)
      : e.key === "Home" ? 0
      : e.key === "End" ? last
      : null;
    if (next === null) return;
    e.preventDefault();
    setActive(next);
    tabRefs.current[next]?.focus();
  };

  return (
    <section id="features" className="section-y">
      <div className="container-x">
        <Reveal variant="group" className="mx-auto mb-8 max-w-[900px] space-y-3 text-center">
          <h2 className="font-display section-h2 text-balance text-[var(--text-primary)]">
            Everything an asset goes through
          </h2>
          <p className="section-lead text-balance text-[var(--text-secondary)]">
            One place for the whole lifecycle — so nothing lives in a spreadsheet, an inbox or
            someone&apos;s memory.
          </p>
        </Reveal>

        {mode === "tabs" && (
          <div role="tablist" aria-label="Lifecycle stages" className="mb-5 grid grid-cols-3 gap-2 md:grid-cols-6">
            {STAGES.map((stage, i) => (
              <button
                key={stage.id}
                ref={(el) => { tabRefs.current[i] = el; }}
                type="button"
                role="tab"
                id={`lc-tab-${stage.id}`}
                aria-controls={`lc-${stage.id}`}
                aria-selected={active === i}
                aria-label={`${i + 1} of ${STAGES.length}: ${stage.title}`}
                tabIndex={active === i ? 0 : -1}
                onClick={() => setActive(i)}
                onKeyDown={(e) => onTabKey(e, i)}
                className={`${focusRing} min-h-14 rounded-xl border px-1 py-2 text-center transition-colors motion-reduce:transition-none ${
                  active === i
                    ? "border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--text-primary)]"
                    : "border-[var(--border-subtle)] bg-[var(--bg-card)] text-[var(--text-secondary)]"
                }`}
              >
                <span className="block font-mono text-xs">{step(i)}</span>
                <span className="block text-[13px] font-semibold">{stage.short}</span>
              </button>
            ))}
          </div>
        )}

        <div className={mode === "pinned" ? "grid grid-cols-[minmax(0,5fr)_minmax(0,6fr)] gap-10 xl:gap-16" : ""}>
          <div className={mode === "static" ? "space-y-6" : mode === "pinned" ? "space-y-16 pb-24" : ""}>
            {STAGES.map((stage, i) => (
              <article
                key={stage.id}
                id={`lc-${stage.id}`}
                data-index={i}
                ref={(el) => { stageRefs.current[i] = el; }}
                role={mode === "tabs" ? "tabpanel" : undefined}
                aria-labelledby={mode === "tabs" ? `lc-tab-${stage.id}` : `lc-title-${stage.id}`}
                hidden={mode === "tabs" && active !== i}
                onFocus={() => setActive(i)}
                className={
                  mode === "pinned"
                    ? ""
                    : `rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-5 shadow-[var(--shadow-card)] sm:p-8 ${mode === "tabs" ? "animate-swap" : ""}`
                }
              >
                <div
                  className={
                    mode === "pinned"
                      ? `border-l-2 pl-6 transition-colors duration-300 motion-reduce:transition-none ${active === i ? "border-[var(--accent)]" : "border-[var(--border-subtle)]"}`
                      : ""
                  }
                >
                  <p className="font-mono text-[13px] font-medium text-[var(--text-muted)]">
                    {step(i)} / {step(STAGES.length - 1)}
                  </p>
                  <h3 id={`lc-title-${stage.id}`} className="font-display card-h3 mt-1 mb-5 text-[var(--text-primary)]">
                    {stage.title}
                  </h3>
                  <div className="space-y-5">
                    {stage.modules.map((module) => (
                      <div key={module.href} className="space-y-4">
                        <ModuleText module={module} />
                        {/* Pinned layout shows these in the preview; screen readers keep them here. */}
                        <div className={mode === "pinned" ? "sr-only" : ""}>
                          <Panel module={module} />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>

          {mode === "pinned" && (
            <div className="sticky top-20 self-start">
              <nav aria-label="Lifecycle progress" className="mb-3">
                <ol className="grid grid-cols-6 gap-2">
                  {STAGES.map((stage, i) => (
                    <li key={stage.id}>
                      <button
                        type="button"
                        onClick={() => goTo(i)}
                        aria-label={`${i + 1} of ${STAGES.length}: ${stage.title}`}
                        aria-current={active === i ? "step" : undefined}
                        className={`${focusRing} w-full rounded-md py-1 text-left`}
                      >
                        <span
                          className={`block h-1 rounded-full transition-colors duration-300 motion-reduce:transition-none ${i <= active ? "bg-[var(--accent)]" : "bg-[var(--border-strong)]"}`}
                        />
                        <span
                          className={`mt-1.5 block truncate text-xs font-semibold ${active === i ? "text-[var(--text-primary)]" : "text-[var(--text-muted)]"}`}
                        >
                          {stage.short}
                        </span>
                      </button>
                    </li>
                  ))}
                </ol>
              </nav>

              {/* All previews share one grid cell and crossfade. */}
              <div
                aria-hidden="true"
                className="grid"
              >
                {STAGES.map((stage, i) => (
                  <div
                    key={stage.id}
                    data-preview={stage.id}
                    className={`col-start-1 row-start-1 flex flex-col gap-3 self-start rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-4 shadow-[var(--shadow-elevated)] xl:p-5 [@media(max-height:720px)]:gap-2 [@media(max-height:720px)]:p-3 transition-[opacity,translate,visibility,transform] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
                      active === i
                        ? "visible translate-y-0 opacity-100 [transform:perspective(1200px)_rotateX(0deg)]"
                        : "invisible translate-y-3 opacity-0 [transform:perspective(1200px)_rotateX(10deg)] motion-reduce:translate-y-0 motion-reduce:[transform:none]"
                    }`}
                  >
                    {stage.modules.map((module) => (
                      <Panel key={module.href} module={module} compact />
                    ))}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
