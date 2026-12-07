"use client";

import React, { useState } from "react";
import { Reveal } from "./MotionPrimitives";
import { Building2, History, Lock, UserCheck } from "lucide-react";

const LAYERS = [
  { icon: Lock, title: "Encrypted connection", detail: "The app and the API are served over HTTPS, so requests are encrypted on the way in." },
  { icon: Building2, title: "Organization check", detail: "Our server checks every request against your organization before returning any records." },
  { icon: UserCheck, title: "Role permissions", detail: "Admins, managers, staff, technicians and auditors each see and act on what their role allows." },
  { icon: History, title: "Audit trail", detail: "Changes are recorded with who made them and when, so you can review them later." },
];

export function SecurityLayers() {
  const [active, setActive] = useState(1);
  return (
    <div className="mt-8 grid grid-cols-1 items-center gap-6 md:grid-cols-2 lg:gap-12">
      <Reveal variant="media" className="[perspective:1100px] md:py-6">
        <div className="layer-stack mx-auto max-w-sm space-y-2.5">
          {LAYERS.map((layer, i) => (
            <button
              key={layer.title}
              type="button"
              aria-pressed={active === i}
              onClick={() => setActive(i)}
              onFocus={() => setActive(i)}
              className={`layer-plate flex min-h-14 w-full items-center gap-3 rounded-xl border px-4 py-3 text-left text-[15px] font-semibold text-[var(--text-primary)] shadow-[var(--shadow-card)] ${
                active === i ? "border-[var(--accent)] bg-[var(--accent-soft)]" : "border-[var(--border-subtle)] bg-[var(--bg-card)]"
              }`}
            >
              <layer.icon aria-hidden="true" className="size-5 shrink-0 text-[var(--accent-deep)]" />
              {layer.title}
            </button>
          ))}
        </div>
      </Reveal>
      <div aria-live="polite" className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-5 sm:p-6">
        <p className="font-mono text-xs font-semibold text-[var(--accent-deep)]">
          Layer {active + 1} of {LAYERS.length}
        </p>
        <h3 className="font-display card-h3 mt-1 text-[var(--text-primary)]">{LAYERS[active].title}</h3>
        <p className="mt-2 min-h-[4.5rem] text-[15px] leading-relaxed text-[var(--text-secondary)]">{LAYERS[active].detail}</p>
        <p className="mt-3 text-xs text-[var(--text-muted)]">Select a layer to see what it does.</p>
      </div>
    </div>
  );
}
