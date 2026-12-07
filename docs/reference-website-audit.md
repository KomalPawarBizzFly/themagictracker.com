# Reference Website Audit — The Magic Tracker

**Target URL:** https://themagictracker.com/  
**Audit Date:** 2026-12-04  
**Inspection Method:** Direct HTTP/bundle inspection of live production HTML (`index.html`), Vite/React production bundles (`assets/index-BeOLg11n.js`, `assets/index-Bx9z2Ygj.css`, lazy-loaded route chunks), and brand assets (`Favicon.svg`). *(Note: Live Chrome DevTools MCP connection was unavailable due to missing `DevToolsActivePort`; all source strings, routes, styles, and assets were extracted directly from the live production deployment.)*

---

## 1. Technical & Architectural Summary of Current Site

- **Stack:** Client-rendered Vite + React + React Router SPA (`<div id="root"></div>`).
- **SEO & Crawling:**
  - `/robots.txt` and `/sitemap.xml` currently fall back to the SPA `index.html` shell (`200 OK` returning HTML rather than plain-text `robots.txt` or XML `sitemap.xml`).
  - Only a single `<title>The Magic Tracker</title>` is present in the static HTML shell; no server-rendered meta descriptions, Open Graph tags, canonical tags, or structured data exist per route.
- **Font Loading:** Google Fonts (`Google Sans` weights 400, 500, 600, 700).
- **Theme System:** Supports `light` and `dark` themes, 13 accent presets (defaulting to `tracker` green `#10A874` / `#3DD598` and `magic` teal `#099E9A` / `#17C3B2`), custom accent hex support, and size/density preferences stored in `localStorage` (`mt.display`).

---

## 2. Public Pages & Routes Discovered

| Route | Chunk / Purpose | Publicly Accessible |
|---|---|---|
| `/` | `Landing-BqPsyplm.js` — Main marketing homepage | Yes |
| `/signup` | `SelectPlan-C0naoI8V.js` — Plan selection (Beginner, Pro, Premium) | Yes |
| `/signup/create` | `CreateOrg-DhoTf7Fm.js` — Organization creation | Yes |
| `/signup/check-email` | `SignupCheckEmail-CjagC7-3.js` — Email verification prompt | Yes |
| `/signup/success` | `SignupSuccess-D5f1M35G.js` — Onboarding completion | Yes |
| `/login` | `Login-CQo00RSi.js` — Sign in | Yes |
| `/login/another-way` | `SignInAnotherWay-3PLIBBwy.js` — Alternate sign-in | Yes |
| `/forgot-password` | `ForgotPassword-DQ_P9NZ9.js` — Password reset request | Yes |
| `/get-the-app` | `GetTheApp-DVno1s3r.js` — Android field app download + QR code | Yes |
| `/contact` | `ContactSupport-CkSd4Eo6.js` — Support ticket form & contact details | Yes |
| `/privacy` | `PrivacyPolicy-D228udzl.js` — Privacy Policy (effective 15 Oct 2026) | Yes |
| `/terms` | `TermsOfService-DJBHBzDP.js` — Terms of Service (effective 15 Oct 2026) | Yes |
| `/cookies` | `CookiePolicy-ZOmCjjwc.js` — Cookie & storage policy | Yes |
| `/admin/api-docs` | `PlatformApiDocs-B21yzfsg.js` — REST API documentation | Authenticated / Platform |

---

## 3. Navigation & Footer Structure (Current Site)

- **Header Navigation:** Brand logo (`/Favicon.svg` + `The Magic Tracker`), anchor links (`#features`, `#how-it-works`, `#solutions`, `#pricing`, `#faq`), theme toggle, Login (`/login`), Primary CTA (`Get started free` -> `/signup`), and mobile drawer.
- **Footer:** Brand & copyright, section anchor links, `Get the app` (`/get-the-app`), Legal links (`/privacy`, `/terms`, `/cookies`), Contact (`/contact`), Support email (`support@1xl.com`), Dubai office address, and cookie notice banner.

---

## 4. Authenticated Application Modules (Verified Capability Scope)

The production bundle defines the full internal workspace modules under `/:orgSlug/...`:
- **Core Asset Management:** `dashboard`, `management-dashboard`, `assets` (with import, labels, bulk-edit, assign, warranty-letter, photos, activity, print-labels), `inventory`, `dead-assets` (dispose, disposal, reinstate), `asset-categories`.
- **Assignments & Workflows:** `allocations`, `transfers`, `asset-request`, `approvals`, `approval-workflows`, `exit-clearances`, `hiring-pipeline`, `renting` (cross-org rentals & listings).
- **Maintenance & Operations:** `maintenance`, `repairs`, `consumables`, `stock-thresholds`, `checklists`, `recovery`, `procurement`, `vendors`.
- **Audits, Finance & Reporting:** `audits`, `audit-verifications` (Field Audits), `audit-cycles`, `audit-discrepancies`, `audit-logs` (Activity Log), `reports`, `lifecycle-reports`, `scheduled-reports`, `depreciation`, `gst-input-credit`, `documents`.
- **Administration & Connectivity:** `companies`, `locations` (Locations & Departments), `users` (User Management), `access-control`, `api-keys`, `hr-integration`, `settings` (Appearance, Branding, General, Login Security, Notifications, Cost Approval, Approval Limits, Depreciation, Mandatory Fields, Backup, System Info), `notifications`, `our-other-products`.
