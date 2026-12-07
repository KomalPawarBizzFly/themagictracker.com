"use client";

import React, { useState, useMemo, useEffect, useRef } from "react";
import { categoryLabel } from "@/data/navigation";
import Link from "next/link";
import { Search, X, ArrowRight } from "lucide-react";
import { ALL_PAGES } from "@/data/pages";

interface SearchModalProps {
  open: boolean;
  onClose: () => void;
}

export function SearchModal({ open, onClose }: SearchModalProps) {
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  const handleClose = () => {
    setQuery("");
    onClose();
  };

  useEffect(() => {
    if (open) {
      setTimeout(() => inputRef.current?.focus(), 40);
    }
  }, [open]);

  // Escape closes the dialog (previously only the ✕ button did).
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setQuery("");
        onClose();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) {
      return ALL_PAGES.filter((p) =>
        [
          "/platform/asset-register",
          "/platform/preventive-maintenance",
          "/platform/allocations",
          "/features/qr-label-generation",
          "/solutions/it-departments",
          "/pricing",
          "/guides/quickstart-same-day",
          "/contact",
        ].includes(p.slug)
      );
    }
    return ALL_PAGES.filter(
      (p) =>
        p.title.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        categoryLabel(p.category).toLowerCase().includes(q) ||
        p.purpose.toLowerCase().includes(q) ||
        p.slug.toLowerCase().includes(q)
    ).slice(0, 14);
  }, [query]);

  if (!open) return null;

  return (
    <div
      className="animate-fade fixed inset-0 z-50 bg-[#0a1d3c]/40 dark:bg-black/65 backdrop-blur-xs flex items-start justify-center pt-16 px-4"
      role="dialog"
      aria-modal="true"
      aria-label="Search The Magic Tracker"
      onClick={handleClose}
    >
      <div
        className="animate-pop w-full max-w-2xl bg-[var(--bg-card-elevated)] border border-[var(--border-subtle)] dark:border-[var(--border-subtle)] rounded-2xl shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 px-4 py-3.5 border-b border-[var(--border-subtle)]">
          <Search className="w-5 h-5 text-[var(--text-muted)] shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search 300 pages: asset register, QR labels, maintenance, API, pricing..."
            className="w-full text-sm text-[var(--text-primary)] dark:text-[var(--text-primary)] placeholder:text-[var(--text-muted)] dark:placeholder:text-[var(--text-muted)] bg-transparent focus:outline-none"
          />
          <button
            type="button"
            onClick={handleClose}
            aria-label="Close search"
            className="p-1.5 rounded-lg text-[var(--text-muted)] dark:text-[var(--text-muted)] hover:text-[var(--text-primary)] dark:hover:text-[var(--text-primary)] hover:bg-[var(--bg-section)] dark:hover:bg-[var(--bg-muted)]"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="max-h-[60vh] overflow-y-auto p-3 divide-y divide-[var(--border-subtle)]">
          {results.length === 0 ? (
            <div className="py-10 text-center text-sm text-[var(--text-muted)]">
              No matching pages found for &ldquo;{query}&rdquo;. Try searching for{" "}
              <span className="font-semibold text-[var(--text-primary)]">maintenance</span>,{" "}
              <span className="font-semibold text-[var(--text-primary)]">QR</span>, or{" "}
              <span className="font-semibold text-[var(--text-primary)]">audits</span>.
            </div>
          ) : (
            results.map((page, idx) => (
              <Link
                key={page.slug}
                style={{ "--i": Math.min(idx, 8) * 0.35 } as React.CSSProperties}
                href={page.slug}
                onClick={handleClose}
                className="stagger-rise flex items-center justify-between gap-4 px-3 py-2.5 rounded-xl hover:bg-[var(--bg-section)] dark:hover:bg-[var(--bg-muted)] transition-colors group outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
              >
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-semibold text-[var(--text-primary)] dark:text-[var(--text-primary)] group-hover:text-[var(--accent-deep)] truncate">
                      {page.title}
                    </span>
                    <span className="shrink-0 text-[11px] font-medium px-2 py-0.5 rounded-full bg-[var(--bg-muted)] text-[var(--text-secondary)]">
                      {categoryLabel(page.category)}
                    </span>
                  </div>
                  <p className="text-xs text-[var(--text-muted)] truncate mt-0.5">{page.purpose}</p>
                </div>
                <ArrowRight className="w-4 h-4 text-[var(--text-muted)] group-hover:text-[var(--accent-deep)] shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0" />
              </Link>
            ))
          )}
        </div>

        <div className="px-4 py-2.5 bg-[var(--bg-section)] border-t border-[var(--border-subtle)] flex items-center justify-between text-xs text-[var(--text-muted)]">
          <span>Indexing all 300 verified Magic Tracker pages</span>
          <Link href="/sitemap-directory" onClick={handleClose} className="font-semibold text-[var(--accent-deep)] link-underline">
            Browse full directory →
          </Link>
        </div>
      </div>
    </div>
  );
}
