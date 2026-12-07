# The Magic Tracker — Page & Route Inventory

**Audit Date:** 2026-12-05  
**Total Static & Dynamic Routes Built (`next build`):** `310` routes (`300` content pages + system/conversion/API routes)

---

## 1. App Router Entrypoints (`src/app/`)

| Route | File | Rendering Mode | Purpose |
|---|---|---|---|
| `/` | `src/app/page.tsx` | Static (`○`) | Main marketing homepage (12 sections + JSON-LD) |
| `/[...slug]` | `src/app/[...slug]/page.tsx` | SSG (`●`, `dynamicParams = false`) | Renders `299` routes from `ALL_PAGES` (`src/data/pages.ts`) |
| `/signup/check-email` | `src/app/signup/check-email/page.tsx` | Static (`○`) | 24-hour email confirmation instructions |
| `/signup/success` | `src/app/signup/success/page.tsx` | Static (`○`) | Post-verification workspace ready page |
| `/sitemap-directory` | `src/app/sitemap-directory/page.tsx` | Static (`○`) | Categorized directory of all `300` pages |
| `/sitemap.xml` | `src/app/sitemap.ts` | Static (`○`) | XML sitemap with priorities (`1.0`, `0.85`, `0.7`) |
| `/robots.txt` | `src/app/robots.ts` | Static (`○`) | Search engine crawl rules + sitemap pointer |
| `/_not-found` | `src/app/not-found.tsx` | Static (`○`) | Custom 404 fallback page |
| `/api/plans` | `src/app/api/plans/route.ts` | Dynamic (`ƒ`) | Live billing plans proxy |
| `/api/android-release` | `src/app/api/android-release/route.ts` | Dynamic (`ƒ`) | Live Android APK metadata proxy |
| `/api/auth/login` | `src/app/api/auth/login/route.ts` | Dynamic (`ƒ`) | Session login POST proxy |

---

## 2. 300-Page Generation Logic & Content Sources

1. **Master Index (`src/data/pages.ts`):**
   - Exports `ALL_PAGES: PageEntry[]` (`300` entries, `6,327` lines) and lookup map `PAGE_BY_SLUG`.
   - Every `PageEntry` defines: `num`, `slug`, `title`, `category`, `parent`, `purpose`, `audience`, `intent`, `source`, `visual`, `seoTitle`, `metaDescription`, `h1`, and `relatedSlugs`.
2. **Rich Content Assembly (`src/data/page-content.ts`):**
   - `getRichPageContent(page)` merges `CATEGORY_CONTEXT[page.category]` (eyebrow, problem/solution framing, 4 default capabilities, 3 implementation steps, default FAQs) with `SLUG_OVERRIDES[page.slug]` where specialized content exists (e.g. `/privacy`, `/terms`, `/cookies`, `/integrations/rest-api`, `/platform/asset-register`, `/platform/preventive-maintenance`).
3. **Specialized Route Overrides inside `src/app/[...slug]/page.tsx`:**
   - `/signup` → renders `<SignupPlanSelector />`
   - `/signup/create` → renders `<AuthExperience mode="signup-create" />`
   - `/login`, `/login/another-way`, `/forgot-password` → renders `<AuthExperience mode={...} />`
   - `/pricing` → embeds `<PricingSection />` and `COMPARISON_ROWS`
   - `/contact` → embeds `<ContactForm />` and verified Dubai/phone/email contact cards
   - `/get-the-app` → embeds `<AndroidReleaseCard />`
   - `/faq` → renders `HOMEPAGE_FAQS` via `<FaqAccordion />`

---

## 3. All 300 Pages by Category (`src/data/pages.ts`)

| # | Category | Page Count | Hub / Parent Examples |
|---|---|---:|---|
| 1 | Company & Main Website | 10 | `/`, `/about`, `/about/philosophy`, `/about/organization-model` |
| 2 | Platform & Product Overview | 25 | `/platform`, `/platform/asset-register`, `/platform/allocations`, `/platform/preventive-maintenance`, `/platform/repairs`, `/platform/consumables`, `/platform/recovery`, `/platform/depreciation`, `/platform/field-audits` |
| 3 | Core Features & Capabilities | 40 | `/features`, `/features/qr-label-generation`, `/features/browser-qr-scanning`, `/features/locations-hierarchy` |
| 4 | Tracking, Monitoring & Analytics | 30 | `/analytics`, `/analytics/activity-log-monitoring`, `/analytics/scheduled-pdf-excel-reports` |
| 5 | Workflows, Automation & Processes | 30 | `/workflows`, `/workflows/request-approve-allocate` |
| 6 | Integrations & Connectivity | 25 | `/integrations`, `/integrations/rest-api`, `/integrations/excel-csv`, `/integrations/custom-smtp` |
| 7 | Use Cases & Industry Applications | 30 | `/solutions`, `/solutions/it-departments`, `/solutions/facilities`, `/solutions/manufacturing`, `/solutions/healthcare`, `/solutions/education`, `/solutions/finance-audit` |
| 8 | Guides, Tutorials & Documentation | 30 | `/guides`, `/guides/create-organization`, `/guides/import-spreadsheet` |
| 9 | Resources & Playbooks | 20 | `/resources` |
| 10 | FAQs, Help & Glossary | 20 | `/faq` |
| 11 | Pricing, Plans & Conversion Pages | 15 | `/pricing`, `/signup`, `/signup/create`, `/login`, `/login/another-way`, `/forgot-password` |
| 12 | Support, Contact & Legal Pages | 10 | `/contact`, `/privacy`, `/terms`, `/cookies`, `/security` |
| 13 | Additional Verified Business & Role Pages | 15 | Role-specific & operational overview pages |
| **Total** | **13 Categories** | **300** | **100% SSG/Static coverage** |

---

## 4. Missing Authenticated Application Routes

No `/app/*` or `/dashboard/*` workspace routes exist in this repository yet (e.g., `/app/dashboard`, `/app/assets`, `/app/allocations`, `/app/maintenance`, `/app/repairs`, `/app/consumables`, `/app/recovery`, `/app/audits`, `/app/depreciation`, `/app/procurement`, `/app/reports`, `/app/settings`).
