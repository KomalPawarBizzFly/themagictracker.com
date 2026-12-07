import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { ALL_PAGES, CATEGORY_LIST } from "@/data/pages";
import { categoryLabel } from "@/data/navigation";
import { Breadcrumbs } from "@/components/Breadcrumbs";

export const metadata: Metadata = {
  title: "300-Page Website Directory",
  description:
    "Browse all 300 verified pages of The Magic Tracker organized across 13 categories.",
  alternates: {
    canonical: "/sitemap-directory",
  },
};

export default function SitemapDirectoryPage() {
  return (
    <section className="py-12 lg:py-16">
      <div className="container-x">
        <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "300-Page Directory" }]} />

        <div className="max-w-2xl mb-12 space-y-3">
          <span className="eyebrow-pill">
            <span className="eyebrow-dot" />
            Complete Information Architecture
          </span>
          <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-[var(--text-primary)]">
            All {ALL_PAGES.length} Pages — The Magic Tracker
          </h1>
          <p className="text-base text-[var(--text-secondary)]">
            Every module, feature, workflow, integration, industry solution, guide, FAQ, and
            governance page organized across {CATEGORY_LIST.length} categories.
          </p>
        </div>

        <div className="space-y-12">
          {CATEGORY_LIST.map((cat) => {
            const items = ALL_PAGES.filter((p) => p.category === cat);
            return (
              <div key={cat} className="border-t border-[var(--border-subtle)] pt-8">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="font-display text-xl font-extrabold text-[var(--text-primary)]">{categoryLabel(cat)}</h2>
                  <span className="px-2.5 py-0.5 rounded-full bg-[var(--bg-muted)] text-xs font-semibold text-[var(--text-secondary)]">
                    {items.length} pages
                  </span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                  {items.map((p) => (
                    <Link
                      key={p.slug}
                      href={p.slug}
                      className="p-3.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] hover:border-[var(--accent)] transition-colors flex items-start justify-between gap-2 group"
                    >
                      <div className="min-w-0">
                        <div className="text-sm font-semibold text-[var(--text-primary)] group-hover:text-[var(--accent-deep)] break-words">
                          {p.title}
                        </div>
                        <div className="text-[11px] font-mono text-[var(--text-muted)] break-all mt-0.5">
                          {p.slug}
                        </div>
                      </div>
                      <span className="text-[11px] font-mono text-[var(--text-muted)] shrink-0">
                        #{String(p.num).padStart(3, "0")}
                      </span>
                    </Link>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
