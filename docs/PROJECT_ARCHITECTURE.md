# The Magic Tracker — Project Architecture

**Audit Date:** 2026-12-05  
**Repository:** `c:\Users\Pc\Desktop\themagictracker.com`  
**Audit Scope:** Read-only architectural inspection of all source files, routes, API proxies, components, data modules, and configuration.

---

## 1. Executive Summary

This repository is currently the **public marketing website, 300-page SEO/information architecture, and pre-app authentication/onboarding gateway** for **The Magic Tracker** (`https://themagictracker.com/`).

It is **not yet** the authenticated multi-tenant B2B SaaS application workspace itself. Core operational modules (Asset Register CRUD, QR scanning engine, Allocations, Preventive Maintenance, Repairs, Consumables, Recovery, Audits, Depreciation, Procurement, Reports, and Billing checkout) are currently **represented as marketing pages, interactive UI mockups, and documented product specifications**, while authentication and live plan/Android metadata proxy to the external backend at `https://api.themagictracker.com`.

---

## 2. Technology Stack

| Layer | Observed Implementation | Version / Source |
|---|---|---|
| Framework | Next.js (App Router, Turbopack) | `^16.0.0` (`package.json`) |
| Language | TypeScript (strict mode via `tsc --noEmit`) | `^5.8.0` |
| UI Library | React + React DOM | `^19.0.0` |
| Styling | Tailwind CSS v4 + CSS Custom Properties (`:root` / `html.dark`) | `^4.1.0`, `@tailwindcss/postcss` |
| Icons | `lucide-react` | `^0.511.0` |
| QR Generation | `qrcode.react` (`<QRCodeSVG>`) | `^4.2.0` |
| Linting | ESLint + `eslint-config-next` | `^9.0.0` |
| Image Config | `images: { unoptimized: true }` | `next.config.ts` |
| Database / ORM | **None installed or configured** | Verified absent in `package.json`, `src/`, and root |
| Testing | **No automated unit/E2E test runner** (verified via `npm run lint`, `typecheck`, `build`) | `package.json` |

---

## 3. Folder Structure

```text
c:\Users\Pc\Desktop\themagictracker.com\
├── docs\                           # 21+ architecture, audit, SEO, content, and roadmap docs
├── public\
│   ├── favicon.svg
│   └── logo.svg
├── src\
│   ├── app\
│   │   ├── [...slug]\page.tsx      # Static-generated catch-all for 299 routes (SSG)
│   │   ├── api\
│   │   │   ├── android-release\route.ts  # HEAD proxy to api.themagictracker.com APK endpoint
│   │   │   ├── auth\login\route.ts       # POST proxy to /api/web/session/login
│   │   │   └── plans\route.ts            # GET proxy to /api/web/billing/plans
│   │   ├── signup\
│   │   │   ├── check-email\page.tsx      # Post-signup verification instructions
│   │   │   └── success\page.tsx          # Post-confirmation onboarding landing
│   │   ├── sitemap-directory\page.tsx    # Human-readable directory of all 300 pages
│   │   ├── globals.css                   # Theme tokens, container-x, typography, animations
│   │   ├── layout.tsx                    # Root layout, fonts, pre-hydration dark mode script
│   │   ├── not-found.tsx                 # Custom 404 page
│   │   ├── page.tsx                      # Main marketing homepage
│   │   ├── robots.ts                     # Dynamic robots.txt
│   │   └── sitemap.ts                    # Dynamic sitemap.xml (300 entries)
│   ├── components\                       # 18 modular React components
│   ├── data\
│   │   ├── page-content.ts               # Rich category templates & per-slug overrides
│   │   ├── pages.ts                      # 300 structured PageEntry records
│   │   └── site.ts                       # Nav menus, pricing plans, FAQs, comparison rows, footer
│   └── lib\
│       └── api.ts                        # Client fetchers for /api/plans and /api/android-release
├── next.config.ts
├── package.json
└── tsconfig.json
```

---

## 4. Rendering & Layout Architecture

- **Global Layout (`src/app/layout.tsx` & `src/components/LayoutShell.tsx`):**
  - Wraps pages with sticky `Header`, `<main className="flex-1">`, and multi-column `Footer`.
  - Pre-hydration inline `<script>` reads `localStorage.getItem("mt.theme")` or `prefers-color-scheme: dark` and toggles `html.dark` immediately.
- **Responsive Container & Typography (`src/app/globals.css`):**
  - `.container-x`: `max-width: 98rem` (`1568px`), horizontal padding `1.25rem` (`<640px`) and `2rem` (`>=640px`).
  - Typography scale: `.hero-h1` (`clamp(2.6rem, 5.6vw, 4.5rem)`), `.section-h2` (`clamp(2rem, 4.2vw, 3.4rem)`), `.card-h3` (`1.5rem`), `.card-h4` (`1.125rem`).
- **Build Output (`next build`):**
  - `310` total build routes: `/` (static), `/_not-found`, `299` SSG `[...slug]` routes, `/signup/check-email`, `/signup/success`, `/sitemap-directory`, `/robots.txt`, `/sitemap.xml`, and `3` dynamic API routes.

---

## 5. Security, SEO, Accessibility & Performance Audit

### Security Observations
- **Authentication Proxy (`/api/auth/login`):** Forwards credentials to `https://api.themagictracker.com/api/web/session/login` with `Origin: https://themagictracker.com`. No local session cookie issuance, JWT verification, or middleware route protection exists in this repo yet.
- **Multi-Organization / RBAC:** Enforced only conceptually in copy; no server-side session middleware, tenant context, or role guard exists in this Next.js codebase because the authenticated `/app/*` workspace is not yet built here.
- **External Redirects on Signup/Recovery:** `AuthExperience.tsx` opens `https://themagictracker.com/signup/create`, `/login/another-way`, and `/forgot-password` externally on submit (`window.open`) rather than executing local DB/email mutations.
- **Missing Security Headers:** `next.config.ts` does not define CSP, `X-Frame-Options`, `X-Content-Type-Options`, or `Referrer-Policy` headers.

### SEO, Accessibility & Performance
- **SEO:** Strong foundation — `metadataBase`, canonical URLs, OpenGraph metadata, JSON-LD (`SoftwareApplication`, `FAQPage`, `BreadcrumbList` via `JsonLd.tsx`), `sitemap.xml`, and `robots.txt`.
- **Accessibility:** Semantic landmarks, `aria-expanded` / `aria-modal` / `aria-current="step"` attributes, keyboard navigation on `LifecycleStorySection` and `SearchModal` (`/` shortcut, `Escape` to close), `prefers-reduced-motion` support in `MotionPrimitives.tsx` and `globals.css`.
- **Performance:** Zero heavy runtime animation dependencies; static SSG for 299 content routes; `images: { unoptimized: true }` disables Next.js automatic WebP/AVIF optimization (low impact currently since only SVGs exist in `public/`).
