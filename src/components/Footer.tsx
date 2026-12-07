"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  ArrowUpRight,
  Box,
  CheckCircle2,
  ChevronDown,
  QrCode,
  Smartphone,
  Wrench,
} from "lucide-react";
import { SITE_CONFIG } from "@/data/site";

/* Every destination appears once in this footer. */

interface FooterLink {
  label: string;
  href: string;
}

interface FooterGroup {
  title: string;
  links: readonly FooterLink[];
  hub?: FooterLink;
}

const link = (label: string, href: string): FooterLink => ({ label, href });

const HIGHLIGHTS = [
  { icon: Box, title: "Asset Register", sub: "Tags, serials and live status", tag: "Track", href: "/platform/asset-register" },
  { icon: QrCode, title: "QR Labels & Scanning", sub: "Any phone camera or Android", tag: "Scan", href: "/features/qr-label-generation" },
  { icon: Wrench, title: "Preventive Maintenance", sub: "Schedules and overdue alerts", tag: "Maintain", href: "/platform/preventive-maintenance" },
  { icon: Smartphone, title: "Android App", sub: "Scan assets in the field", tag: "Mobile", href: "/get-the-app" },
] as const;

const WHY_POINTS = [
  "Every asset in one place",
  "QR labels anyone can scan",
  "Schedules & overdue alerts",
  "Organization-isolated data",
] as const;

const GUIDES: FooterGroup = {
  title: "Guides",
  links: [
    link("Create Organization", "/guides/create-organization"),
    link("Import Spreadsheet", "/guides/import-spreadsheet"),
    link("Print QR Labels", "/guides/print-qr-labels"),
    link("Roles & Permissions", "/guides/roles-permissions"),
    link("Running a Field Audit", "/guides/running-field-audit"),
    link("Scheduled Reports", "/guides/scheduled-reports"),
  ],
  hub: link("All 30 guide pages", "/guides"),
};

/* Middle zone: four columns, two groups each. */
const DIRECTORY: readonly (readonly FooterGroup[])[] = [
  [
    {
      title: "Platform",
      links: [
        link("Allocations", "/platform/allocations"),
        link("Repairs", "/platform/repairs"),
        link("Consumables", "/platform/consumables"),
        link("Recovery", "/platform/recovery"),
        link("Asset Audits", "/platform/field-audits"),
        link("Depreciation", "/platform/depreciation"),
        link("Procurement", "/platform/procurement"),
      ],
      hub: link("All 25 platform pages", "/platform"),
    },
    {
      title: "Workflows",
      links: [
        link("Request, Approve, Allocate", "/workflows/request-approve-allocate"),
        link("Maintenance Cycle", "/workflows/preventive-maintenance-cycle"),
        link("Repair Approval", "/workflows/repair-approval-workflow"),
        link("Annual Audit Cycle", "/workflows/annual-audit-cycle"),
        link("Bulk QR Rollout", "/workflows/bulk-qr-rollout"),
        link("Loss & Damage Recovery", "/workflows/loss-damage-recovery"),
        link("Depreciation Closing", "/workflows/depreciation-closing"),
        link("Procurement to Asset", "/workflows/procurement-to-asset"),
      ],
      hub: link("All 30 workflow pages", "/workflows"),
    },
  ],
  [
    {
      title: "Features",
      links: [
        link("Browser QR Scanning", "/features/browser-qr-scanning"),
        link("Bulk QR Printing", "/features/bulk-qr-printing"),
        link("CSV & Excel Import", "/features/csv-excel-import"),
        link("Custom Fields", "/features/custom-fields"),
        link("Smart Search", "/features/smart-search"),
        link("Locations Hierarchy", "/features/locations-hierarchy"),
        link("Dead Asset Write-Offs", "/features/dead-asset-write-offs"),
      ],
      hub: link("All 40 feature pages", "/features"),
    },
    {
      title: "Analytics",
      links: [
        link("Lifecycle Reports", "/analytics/lifecycle-reports"),
        link("Scheduled PDF & Excel", "/analytics/scheduled-pdf-excel-reports"),
        link("Maintenance Schedules", "/analytics/maintenance-schedules"),
        link("Overdue Alerts", "/analytics/overdue-maintenance-alerts"),
        link("Repair Cost History", "/analytics/repair-cost-history"),
        link("Audit Cycle Progress", "/analytics/audit-cycle-progress"),
        link("Consumable Stock", "/analytics/consumable-stock-levels"),
        link("QR Scan Logging", "/analytics/qr-scan-logging"),
      ],
      hub: link("All 30 analytics pages", "/analytics"),
    },
  ],
  [
    {
      title: "Solutions",
      links: [
        link("IT Onboarding & Offboarding", "/solutions/it-onboarding-offboarding"),
        link("Multi-Location Facilities", "/solutions/facilities-multi-location"),
        link("Multi-Company Governance", "/solutions/multi-company-governance"),
        link("Departmental Consumables", "/solutions/departmental-consumables"),
        link("Field Team Audits", "/solutions/field-team-audits"),
      ],
      hub: link("All 30 solution pages", "/solutions"),
    },
    {
      title: "Industries",
      links: [
        link("IT Departments", "/solutions/it-departments"),
        link("Facilities Management", "/solutions/facilities"),
        link("Manufacturing", "/solutions/manufacturing"),
        link("Healthcare", "/solutions/healthcare"),
        link("Education", "/solutions/education"),
        link("Finance & Audit", "/solutions/finance-audit"),
      ],
    },
  ],
  [
    {
      title: "Resources",
      links: [
        link("Why Spreadsheets Fail", "/resources/why-spreadsheets-fail"),
        link("Lighter Than a CMMS", "/resources/lighter-than-cmms"),
        link("Physical Audit Playbook", "/resources/physical-audit-playbook"),
        link("QR Labeling Best Practices", "/resources/qr-labeling-best-practices"),
      ],
      hub: link("All 20 resource pages", "/resources"),
    },
    {
      title: "Integrations",
      links: [
        link("Excel & CSV", "/integrations/excel-csv"),
        link("Email (Custom SMTP)", "/integrations/custom-smtp"),
        link("Gmail SMTP", "/integrations/gmail-smtp"),
        link("PDF & Excel Reports", "/integrations/pdf-excel-reports"),
        link("REST API", "/integrations/rest-api"),
        link("QR Browser Scanner", "/integrations/qr-browser-scanner"),
      ],
      hub: link("All 25 integration pages", "/integrations"),
    },
    GUIDES,
  ],
];

/* Right rail, under the actions. */
const RAIL: readonly FooterGroup[] = [
  {
    title: "Product",
    links: [
      link("Pricing & Plans", "/pricing"),
      link("Compare Plans", "/pricing/compare"),
      link("Security", "/security"),
      link("Sign In", "/login"),
    ],
  },
  {
    title: "Support",
    links: [
      link("FAQ", "/faq"),
      link("Support Tickets", "/support/tickets"),
      link("Android Install Help", "/support/android-install"),
      link("Browser Scanning Help", "/support/browser-scanning"),
    ],
  },
];

const BOTTOM_LINKS: readonly FooterLink[] = [
  link("Privacy Policy", "/privacy"),
  link("Terms & Conditions", "/terms"),
  link("Cookie Policy", "/cookies"),
  link("Sitemap", "/sitemap-directory"),
];

const focusRing = "outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]";
const ease = "transition-colors duration-200 motion-reduce:transition-none";
const textLink = `${focusRing} ${ease} rounded hover:text-[var(--accent-deep)]`;
const headingText = "text-xs font-bold uppercase tracking-[0.08em] text-[var(--text-primary)]";
/* Short accent rule sitting on a hairline, under each heading (sm and up). */
const headingRule =
  "relative border-b border-[var(--border-subtle)] pb-2.5 after:absolute after:-bottom-px after:left-0 after:h-0.5 after:w-7 after:bg-[var(--accent)]";

/* An accordion below the sm breakpoint, an open column above it. */
function LinkGroup({ group }: { group: FooterGroup }) {
  const [open, setOpen] = useState(false);
  const id = `footer-${group.title.toLowerCase()}`;

  return (
    <div className="border-b border-[var(--border-subtle)] sm:border-0">
      <h2 className={headingText}>
        <button
          type="button"
          aria-expanded={open}
          aria-controls={id}
          onClick={() => setOpen((v) => !v)}
          className={`${focusRing} flex min-h-12 w-full items-center justify-between rounded font-bold uppercase tracking-[0.08em] sm:hidden`}
        >
          {group.title}
          <ChevronDown
            aria-hidden="true"
            className={`size-4 text-[var(--text-muted)] transition-transform motion-reduce:transition-none ${open ? "rotate-180" : ""}`}
          />
        </button>
        <span className={`hidden sm:block ${headingRule}`}>{group.title}</span>
      </h2>

      <div id={id} className={`pb-4 sm:block sm:pb-0 sm:pt-3 ${open ? "block" : "hidden"}`}>
        <ul>
          {group.links.map((item) => (
            <li key={item.href}>
              <Link href={item.href} className={`${textLink} block py-2 text-sm leading-5 sm:py-1`}>
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
        {group.hub && (
          <Link
            href={group.hub.href}
            aria-label={`${group.hub.label} in ${group.title}`}
            className={`${focusRing} ${ease} mt-2.5 inline-flex items-center rounded-full border border-[var(--accent)]/35 px-3 py-1 text-xs font-bold text-[var(--accent-deep)] hover:bg-[var(--accent-soft)]`}
          >
            {group.hub.label}
          </Link>
        )}
      </div>
    </div>
  );
}

export function Footer() {
  return (
    <footer aria-label="Master footer" className="site-footer text-[var(--text-secondary)]">
      {/* Tagline tab hanging from the top edge */}
      <div className="container-x flex justify-center">
        <p className="rounded-b-2xl bg-[var(--acc-fill)] px-6 py-2 text-center text-sm font-bold text-[var(--acc-fill-fg)] shadow-[var(--shadow-card-hover)]">
          Every Asset. One Place. Total Control.
        </p>
      </div>

      <div className="container-x">
        {/* Upper area: brand rail, directory, action rail */}
        <div className="grid grid-cols-1 gap-y-4 pb-8 pt-8 sm:gap-y-10 sm:py-10 lg:grid-cols-[16rem_minmax(0,1fr)] xl:grid-cols-[18rem_minmax(0,1fr)_14rem] lg:py-12">
          <div className="space-y-6 lg:border-r lg:border-[var(--border-subtle)] lg:pr-8">
            <div className="space-y-3">
              <Link href="/" className={`${focusRing} inline-flex items-center gap-2 rounded-lg`}>
                {/* White plate keeps the navy half of the mark visible on the dark footer. */}
                <span className="rounded-lg bg-[#ffffff] px-1.5 py-1">
                  <Image src="/logo.svg" alt="The Magic Tracker logo" width={38} height={28} className="h-7 w-auto" />
                </span>
                <span className="font-display text-xl font-extrabold tracking-tight text-[var(--brand-ink)]">
                  {SITE_CONFIG.name}
                </span>
              </Link>
              <p className="font-display text-xl font-bold leading-snug tracking-tight text-[var(--text-primary)]">
                Know where every asset is, <span className="text-gradient">and what it needs next.</span>
              </p>
              <p className="text-sm leading-relaxed">
                Asset tracking, preventive maintenance and reporting for organizations that look after
                equipment – from the first purchase to the last write-off.
              </p>
            </div>

            <ul className="grid grid-cols-2 gap-2 lg:grid-cols-1">
              {HIGHLIGHTS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className={`${focusRing} ${ease} group flex h-full items-center gap-2.5 rounded-xl sm:gap-3 border border-[var(--border-subtle)] bg-[var(--bg-card)] p-2.5 hover:border-[var(--accent)]/60`}
                  >
                    <span className="hidden size-9 shrink-0 min-[360px]:grid place-items-center rounded-lg bg-[var(--accent-soft)] text-[var(--accent-deep)]">
                      <item.icon aria-hidden="true" className="size-4" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-[13px] font-semibold leading-snug text-[var(--text-primary)]">
                        {item.title}
                      </span>
                      <span className="hidden text-xs leading-snug text-[var(--text-muted)] sm:block">{item.sub}</span>
                    </span>
                    <span className="hidden shrink-0 rounded-full bg-[var(--accent-soft)] px-2 py-0.5 text-[11px] font-bold text-[var(--accent-deep)] sm:inline">
                      {item.tag}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <nav
            aria-label="Footer navigation"
            className="grid grid-cols-1 content-start sm:grid-cols-2 sm:gap-x-6 sm:gap-y-8 md:grid-cols-4 lg:grid-cols-2 lg:pl-8 xl:grid-cols-4 xl:pr-8"
          >
            {DIRECTORY.map((column) => (
              <div key={column[0].title} className="sm:space-y-8">
                {column.map((group) => (
                  <LinkGroup key={group.title} group={group} />
                ))}
              </div>
            ))}
          </nav>

          <div className="grid content-start sm:grid-cols-3 sm:gap-8 lg:col-span-2 lg:border-t lg:border-[var(--border-subtle)] lg:pt-8 xl:col-span-1 xl:grid-cols-1 xl:border-l xl:border-t-0 xl:pl-8 xl:pt-0">
            <div className="py-4 sm:py-0">
              <h2 className={`${headingText} ${headingRule}`}>Why Magic Tracker</h2>
              <ul className="space-y-2.5 pt-3">
                {WHY_POINTS.map((point) => (
                  <li key={point} className="flex items-start gap-2 text-sm font-medium leading-5">
                    <CheckCircle2 aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-[var(--accent-deep)]" />
                    {point}
                  </li>
                ))}
              </ul>
              <div className="mt-5 space-y-2.5">
                <Link href="/contact" className="btn-secondary w-full rounded-full">
                  Talk to Us
                  <ArrowRight aria-hidden="true" className="size-4" />
                </Link>
                <Link href="/signup" className="btn-primary btn-shine w-full justify-between rounded-full">
                  Get Started Free
                  <ArrowUpRight aria-hidden="true" className="size-4" />
                </Link>
              </div>
            </div>
            <div className="contents sm:col-span-2 sm:grid sm:grid-cols-2 sm:content-start sm:gap-6 xl:col-span-1 xl:grid-cols-1 xl:gap-8">
              {RAIL.map((group) => (
                <LinkGroup key={group.title} group={group} />
              ))}
            </div>
          </div>
        </div>

      </div>

      {/* Bottom bar: one line from lg up. Right padding keeps the scroll button clear. */}
      <div className="border-t border-[var(--border-subtle)] bg-[var(--bg-muted)] text-sm text-[var(--text-muted)]">
        <div
          data-footer-bar=""
          className="container-x flex flex-col items-center gap-2 pb-20 pt-4 text-center md:pb-4 lg:flex-row lg:justify-between lg:gap-6"
        >
          <p>
            Copyright © 2026 {SITE_CONFIG.name}.{" "}
            <span className="whitespace-nowrap lg:ml-2">
              Made with{" "}
              <a
                href="https://mengo.si/"
                target="_blank"
                rel="noopener noreferrer"
                className={`${focusRing} rounded font-semibold text-[var(--accent-deep)] underline underline-offset-4`}
              >
                mengo.si
              </a>
            </span>
          </p>
          <ul className="flex flex-wrap items-center justify-center gap-x-5 gap-y-1 lg:flex-nowrap lg:pr-14">
            {BOTTOM_LINKS.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className={`${textLink} block whitespace-nowrap py-1`}>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
