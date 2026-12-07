"use client";

import React, { useRef, useState } from "react";

export interface ShowcaseTab {
  id: string;
  label: string;
  panel: React.ReactNode;
}

/* Accessible tabs. All panels are in the HTML, so their text and links are indexable. */
export function ShowcaseTabs({ label, tabs, rail = false }: { label: string; tabs: ShowcaseTab[]; rail?: boolean }) {
  const [active, setActive] = useState(0);
  const refs = useRef<(HTMLButtonElement | null)[]>([]);

  const onKey = (e: React.KeyboardEvent, i: number) => {
    const last = tabs.length - 1;
    const next =
      e.key === "ArrowRight" || (rail && e.key === "ArrowDown") ? (i === last ? 0 : i + 1)
      : e.key === "ArrowLeft" || (rail && e.key === "ArrowUp") ? (i === 0 ? last : i - 1)
      : e.key === "Home" ? 0
      : e.key === "End" ? last
      : null;
    if (next === null) return;
    e.preventDefault();
    setActive(next);
    refs.current[next]?.focus();
  };

  return (
    <div className={rail ? "lg:grid lg:grid-cols-[15rem_minmax(0,1fr)] lg:items-start lg:gap-6" : ""}>
      <div role="tablist" aria-label={label} className={`mb-5 flex flex-wrap justify-center gap-2 ${rail ? "lg:mb-0 lg:flex-col" : ""}`}>
        {tabs.map((tab, i) => (
          <button
            key={tab.id}
            ref={(el) => { refs.current[i] = el; }}
            type="button"
            role="tab"
            id={`tab-${tab.id}`}
            aria-controls={`panel-${tab.id}`}
            aria-selected={active === i}
            tabIndex={active === i ? 0 : -1}
            onClick={() => setActive(i)}
            onKeyDown={(e) => onKey(e, i)}
            className={`${rail ? "lg:min-h-14 lg:rounded-2xl lg:text-left" : ""} min-h-11 rounded-full border px-4 text-sm font-semibold transition-colors motion-reduce:transition-none ${
              active === i
                ? "border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--text-primary)]"
                : "border-[var(--border-subtle)] bg-[var(--bg-card)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>
      <div className="min-w-0">
      {tabs.map((tab, i) => (
        <div
          key={tab.id}
          role="tabpanel"
          id={`panel-${tab.id}`}
          aria-labelledby={`tab-${tab.id}`}
          hidden={active !== i}
          className="animate-swap"
        >
          {tab.panel}
        </div>
      ))}
      </div>
    </div>
  );
}
