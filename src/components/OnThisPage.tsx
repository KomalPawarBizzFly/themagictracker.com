"use client";

import React, { useEffect, useState } from "react";

/* Sticky section menu for long content pages; highlights the section in view. */
export function OnThisPage({ items }: { items: { id: string; label: string }[] }) {
  const [active, setActive] = useState(items[0]?.id);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) if (entry.isIntersecting) setActive(entry.target.id);
      },
      { rootMargin: "-30% 0px -60% 0px" }
    );
    items.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, [items]);

  return (
    <nav aria-label="On this page" className="sticky top-16 z-30 border-b border-[var(--border-subtle)] bg-[var(--bg-header)] backdrop-blur-md">
      <div className="container-x flex items-center gap-4">
        <span className="hidden shrink-0 text-xs font-bold uppercase tracking-wider text-[var(--text-muted)] md:block">
          On this page
        </span>
        <ul className="flex min-w-0 gap-1 overflow-x-auto py-2 [scrollbar-width:none]">
          {items.map(({ id, label }) => (
            <li key={id} className="shrink-0">
              <a
                href={`#${id}`}
                aria-current={active === id ? "location" : undefined}
                className={`flex min-h-10 items-center rounded-full px-3.5 text-sm font-semibold ${
                  active === id ? "bg-[var(--accent-soft)] text-[var(--accent-deep)]" : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                }`}
              >
                {label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}
