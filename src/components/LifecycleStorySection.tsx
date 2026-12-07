"use client";

import React, { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { CheckCircle2, ClipboardList } from "lucide-react";
import { usePrefersReducedMotion } from "@/components/MotionPrimitives";

type StepIndex = 0 | 1 | 2;

interface StoryStep {
  index: StepIndex;
  eyebrow: string;
  title: string;
  text: string;
  points: [string, string][];
}

const STORY_STEPS: StoryStep[] = [
  {
    index: 0,
    eyebrow: "Asset lifecycle",
    title: "Complete visibility into every asset",
    text: "From laptops and monitors to furniture and machinery - one register with the detail you need and a status you can trust.",
    points: [
      ["Status tracking.", "Available, allocated, under maintenance, retired, disposed"],
      ["Bulk operations.", "Import and export assets from CSV or Excel"],
      ["Smart search.", "Find anything by tag, name, serial, brand or location"],
      ["Dead assets.", "Keep written-off assets and their depreciated value"],
    ],
  },
  {
    index: 1,
    eyebrow: "Operations",
    title: "Maintenance on schedule, repairs under control",
    text: "Plan preventive maintenance, run repairs through approval, and see what every asset has cost you to keep running.",
    points: [
      ["Scheduled maintenance.", "Recurring service with technician assignment"],
      ["Repair workflow.", "Priority, estimates, approvals, vendors and costs"],
      ["Overdue alerts.", "Reminders before a service date slips"],
      ["Cost history.", "Maintenance and repair spend per asset"],
    ],
  },
  {
    index: 2,
    eyebrow: "Workflow",
    title: "Request, approve, allocate",
    text: "People request what they need, managers approve in one click, and the allocation is recorded the moment the asset changes hands.",
    points: [
      ["Asset requests.", "Submitted with urgency and a reason"],
      ["Approvals.", "Pending, approved, fulfilled or rejected"],
      ["Allocation history.", "Who had what, and when"],
      ["Returns.", "Check assets back in and reassign them"],
    ],
  },
];

function StoryMockPanel({ activeStep }: { activeStep: StepIndex }) {
  if (activeStep === 0) {
    return (
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <span className="text-lg font-bold text-[var(--text-primary)]">Assets</span>
          <span className="px-3 py-0.5 rounded-full bg-[var(--bg-muted)] text-xs font-semibold text-[var(--text-secondary)]">
            1,284
          </span>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-[var(--border-subtle)] text-[var(--text-muted)]">
                <th className="pb-2.5 font-medium">Tag</th>
                <th className="pb-2.5 font-medium">Name</th>
                <th className="hidden pb-2.5 font-medium sm:table-cell">Category</th>
                <th className="pb-2.5 font-medium text-right">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--border-subtle)]">
              {[
                { tag: "LAP-001", name: "ThinkPad T14", cat: "Laptop", status: "Allocated", tone: "bg-[var(--accent-soft)] text-[var(--accent-deep)]" },
                { tag: "MON-018", name: "Dell U2723QE", cat: "Monitor", status: "Available", tone: "bg-[var(--bg-muted)] text-[var(--text-secondary)]" },
                { tag: "PRN-004", name: "HP LaserJet", cat: "Printer", status: "Maintenance", tone: "bg-[#fbf1dc] text-[#a86a06]" },
                { tag: "CHR-112", name: "Task chair", cat: "Furniture", status: "Allocated", tone: "bg-[var(--accent-soft)] text-[var(--accent-deep)]" },
              ].map((r) => (
                <tr key={r.tag}>
                  <td className="py-3.5 pr-2 font-medium whitespace-nowrap text-[var(--text-primary)]">{r.tag}</td>
                  <td className="py-3.5 text-[var(--text-primary)]">
                    {r.name}
                    <span className="block text-xs text-[var(--text-secondary)] sm:hidden">{r.cat}</span>
                  </td>
                  <td className="hidden py-3.5 text-[var(--text-secondary)] sm:table-cell">{r.cat}</td>
                  <td className="py-3.5 text-right">
                    <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${r.tone}`}>
                      {r.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    );
  }

  if (activeStep === 1) {
    return (
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <span className="text-lg font-bold text-[var(--text-primary)]">Operations</span>
          <span className="px-3 py-0.5 rounded-full bg-[var(--bg-muted)] text-xs font-semibold text-[var(--text-secondary)]">
            This month
          </span>
        </div>
        <div className="grid grid-cols-3 gap-2 sm:gap-3">
          <div className="p-3 sm:p-4 rounded-xl bg-[var(--bg-section)] border border-[var(--border-subtle)]">
            <div className="text-xs sm:text-[13px] text-[var(--text-muted)]">Scheduled</div>
            <div className="font-display text-3xl font-bold text-[var(--text-primary)] mt-1">
              12
            </div>
          </div>
          <div className="p-3 sm:p-4 rounded-xl bg-[var(--bg-section)] border border-[var(--border-subtle)]">
            <div className="text-xs sm:text-[13px] text-[var(--text-muted)]">In progress</div>
            <div className="font-display text-3xl font-bold text-[var(--text-primary)] mt-1">
              3
            </div>
          </div>
          <div className="p-3 sm:p-4 rounded-xl bg-[var(--bg-section)] border border-[var(--border-subtle)]">
            <div className="text-xs sm:text-[13px] text-[var(--text-muted)]">Completed</div>
            <div className="font-display text-3xl font-bold text-[var(--accent-deep)] mt-1">
              28
            </div>
          </div>
        </div>
        <div className="p-4 rounded-xl bg-[var(--bg-section)] border border-[var(--border-subtle)] space-y-2.5">
          <div className="flex items-center justify-between text-sm font-semibold text-[var(--text-primary)]">
            <span>On-time completion</span>
            <span>
              94%
            </span>
          </div>
          <div className="h-2.5 w-full overflow-hidden rounded-full bg-[var(--border-subtle)]">
            <div className="h-full w-[94%] rounded-full bg-[var(--accent)]" />
          </div>
          <div className="flex items-center justify-between pt-1" aria-hidden="true">
            {Array.from({ length: 28 }).map((_, i) => (
              <span key={i} className="w-px h-2 bg-[var(--border-strong)]" />
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <span className="text-lg font-bold text-[var(--text-primary)] inline-flex items-center gap-1.5">
          <ClipboardList className="w-4 h-4 text-[var(--accent-deep)]" /> Requests
        </span>
        <span className="px-3 py-0.5 rounded-full bg-[#fbf1dc] text-[#a86a06] text-xs font-semibold">
          1 pending
        </span>
      </div>
      <div className="space-y-2.5">
        {[
          { item: "MacBook Pro 16", meta: "Priya S. · Urgent", state: "Pending", tone: "bg-[#fbf1dc] text-[#a86a06]" },
          { item: "Second monitor", meta: "Omar K. · Normal", state: "Approved", tone: "bg-[var(--accent-soft)] text-[var(--accent-deep)]" },
          { item: "Keyboard and mouse", meta: "Lena M. · Standard", state: "Fulfilled", tone: "bg-[var(--bg-muted)] text-[var(--text-secondary)]" },
        ].map((req) => (
          <div
            key={req.item}
            className="p-4 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-section)]/50 flex items-center justify-between text-sm"
          >
            <div>
              <div className="font-semibold text-[var(--text-primary)]">{req.item}</div>
              <div className="text-xs text-[var(--text-muted)] mt-0.5">{req.meta}</div>
            </div>
            <span className={`px-2.5 py-0.5 rounded-full text-xs font-semibold ${req.tone}`}>
              {req.state}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

/* "static" is the server and no-JavaScript layout: every step stacked with its preview. */
type Mode = "static" | "tabs" | "pinned";

const DESKTOP = "(min-width: 1024px) and (min-height: 520px)";
function subscribeDesktop(cb: () => void) {
  const mq = window.matchMedia(DESKTOP);
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
}
const getMode = (): Mode => (window.matchMedia(DESKTOP).matches ? "pinned" : "tabs");
const getServerMode = (): Mode => "static";

const focusRing = "outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]";
const panelCard =
  "rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-4 sm:p-6 shadow-[var(--shadow-elevated)]";

function ExampleTag() {
  return (
    <p className="mt-3 text-right text-[11px] font-semibold text-[var(--text-muted)]">Example data</p>
  );
}

export function LifecycleStorySection() {
  const mode = useSyncExternalStore(subscribeDesktop, getMode, getServerMode);
  const reduced = usePrefersReducedMotion();
  const [active, setActive] = useState<StepIndex>(0);
  const stepRefs = useRef<(HTMLElement | null)[]>([]);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  /* Pinned layout: the step crossing the middle of the screen is the active one. */
  useEffect(() => {
    if (mode !== "pinned") return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(Number((entry.target as HTMLElement).dataset.step) as StepIndex);
        }
      },
      { rootMargin: "-50% 0px -50% 0px" }
    );
    stepRefs.current.forEach((el) => el && observer.observe(el));
    return () => observer.disconnect();
  }, [mode]);

  const goTo = (i: StepIndex) => {
    setActive(i);
    stepRefs.current[i]?.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "center" });
  };

  const onTabKey = (e: React.KeyboardEvent, i: number) => {
    const last = STORY_STEPS.length - 1;
    const next =
      e.key === "ArrowRight" ? (i === last ? 0 : i + 1)
      : e.key === "ArrowLeft" ? (i === 0 ? last : i - 1)
      : e.key === "Home" ? 0
      : e.key === "End" ? last
      : null;
    if (next === null) return;
    e.preventDefault();
    setActive(next as StepIndex);
    tabRefs.current[next]?.focus();
  };

  return (
    <section className="surface-tint py-12 lg:py-16">
      <div className="container-x">
        {mode === "tabs" && (
          <div role="tablist" aria-label="Lifecycle steps" className="mx-auto mb-5 grid max-w-2xl grid-cols-3 gap-2">
            {STORY_STEPS.map((step) => (
              <button
                key={step.eyebrow}
                ref={(el) => { tabRefs.current[step.index] = el; }}
                type="button"
                role="tab"
                id={`story-tab-${step.index}`}
                aria-controls={`story-step-${step.index}`}
                aria-selected={active === step.index}
                tabIndex={active === step.index ? 0 : -1}
                onClick={() => setActive(step.index)}
                onKeyDown={(e) => onTabKey(e, step.index)}
                className={`${focusRing} min-h-11 rounded-full border px-2 py-2 text-[13px] font-semibold transition-colors motion-reduce:transition-none ${
                  active === step.index
                    ? "border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--text-primary)]"
                    : "border-[var(--border-subtle)] bg-[var(--bg-card)] text-[var(--text-secondary)]"
                }`}
              >
                {step.eyebrow}
              </button>
            ))}
          </div>
        )}

        {/* Preview on the left, mirroring the showcase above it. */}
        <div className={mode === "pinned" ? "grid grid-cols-[minmax(0,1fr)_minmax(0,1fr)] gap-10 xl:gap-16" : ""}>
          {mode === "pinned" && (
            <div className="sticky top-[max(5rem,calc(50vh-14rem))] self-start">
              <nav aria-label="Lifecycle steps" className="mb-3">
                <ol className="grid grid-cols-3 gap-2">
                  {STORY_STEPS.map((step) => (
                    <li key={step.eyebrow}>
                      <button
                        type="button"
                        onClick={() => goTo(step.index)}
                        aria-current={active === step.index ? "step" : undefined}
                        className={`${focusRing} w-full rounded-md py-1 text-left`}
                      >
                        <span
                          className={`block h-1 rounded-full transition-colors duration-300 motion-reduce:transition-none ${step.index <= active ? "bg-[var(--accent)]" : "bg-[var(--border-strong)]"}`}
                        />
                        <span
                          className={`mt-1.5 block text-[13px] font-semibold ${active === step.index ? "text-[var(--text-primary)]" : "text-[var(--text-muted)]"}`}
                        >
                          {step.eyebrow}
                        </span>
                      </button>
                    </li>
                  ))}
                </ol>
              </nav>

              {/* Previews share one cell, so the card keeps its height while they crossfade. */}
              <div className={panelCard} aria-hidden="true">
                <div className="grid">
                  {STORY_STEPS.map((step) => (
                    <div
                      key={step.eyebrow}
                      data-preview={step.index}
                      className={`col-start-1 row-start-1 transition-[opacity,translate,visibility] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
                        active === step.index
                          ? "visible translate-y-0 opacity-100"
                          : "invisible translate-y-3 opacity-0 motion-reduce:translate-y-0"
                      }`}
                    >
                      <StoryMockPanel activeStep={step.index} />
                    </div>
                  ))}
                </div>
                <ExampleTag />
              </div>
            </div>
          )}

          <div className={mode === "pinned" ? "space-y-16 pb-12" : mode === "static" ? "space-y-8" : ""}>
            {STORY_STEPS.map((step) => {
              const isActive = active === step.index;
              return (
                <article
                  key={step.eyebrow}
                  id={`story-step-${step.index}`}
                  ref={(el) => { stepRefs.current[step.index] = el; }}
                  data-step={step.index}
                  role={mode === "tabs" ? "tabpanel" : undefined}
                  aria-labelledby={mode === "tabs" ? `story-tab-${step.index}` : `story-title-${step.index}`}
                  hidden={mode === "tabs" && !isActive}
                  onClick={mode === "pinned" ? () => setActive(step.index) : undefined}
                  className={
                    mode === "pinned"
                      ? `rounded-3xl border p-6 transition-[background-color,border-color,box-shadow] duration-500 motion-reduce:transition-none xl:p-8 ${
                          isActive
                            ? "border-[var(--border-subtle)] bg-[var(--bg-card)] shadow-[var(--shadow-card-hover)]"
                            : "border-transparent"
                        }`
                      : `mx-auto max-w-2xl rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-5 shadow-[var(--shadow-card)] sm:p-8 ${mode === "tabs" ? "animate-swap" : ""}`
                  }
                >
                  <p className="text-xs font-bold uppercase tracking-[0.08em] text-[var(--accent-deep)]">
                    {step.eyebrow}
                  </p>
                  <h3
                    id={`story-title-${step.index}`}
                    className="font-display mt-2 text-balance text-2xl font-bold leading-tight tracking-tight text-[var(--text-primary)] sm:text-3xl xl:text-4xl"
                  >
                    {step.title}
                  </h3>
                  <p className="mt-3 text-base leading-relaxed text-[var(--text-secondary)] xl:text-lg">{step.text}</p>
                  <ul className="mt-5 grid gap-x-5 gap-y-3 sm:grid-cols-2">
                    {step.points.map(([label, detail]) => (
                      <li key={label} className="flex items-start gap-2.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                        <CheckCircle2 aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-[var(--accent-deep)]" />
                        <span>
                          <strong className="block font-semibold text-[var(--text-primary)]">{label}</strong>
                          {detail}
                        </span>
                      </li>
                    ))}
                  </ul>
                  {/* Pinned layout shows this in the preview; screen readers keep it here. */}
                  <div className={mode === "pinned" ? "sr-only" : "mt-6 border-t border-[var(--border-subtle)] pt-5"}>
                    <StoryMockPanel activeStep={step.index} />
                    <ExampleTag />
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
