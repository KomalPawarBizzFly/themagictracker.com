# The Magic Tracker — Complete Feature Inventory

**Audit Date:** 2026-12-05  
**Status Legend:**
- **Functional:** Real interactive behavior backed by live API/logic.
- **Partially Implemented:** UI or API proxy exists, but end-to-end persistence/session handling is incomplete or delegated externally.
- **UI-Only / Mockup:** Interactive or visual frontend demonstration with hardcoded sample data; no backend CRUD.
- **Missing:** Required B2B SaaS application functionality not present in this repository.

---

| # | Feature / Module | Current Status | Observed Implementation in Repo | Missing Work for Full SaaS |
|---|---|---|---|---|
| 1 | **Marketing Website & 300-Page SEO Hub** | **Functional** | `src/app/page.tsx`, `src/app/[...slug]/page.tsx`, `src/data/pages.ts`, `page-content.ts`, `site.ts` | Replace generic category copy on non-overridden slugs with deeper product screenshots/guides as app stabilizes. |
| 2 | **Search (300-Page Command Palette)** | **Functional** | `src/components/SearchModal.tsx` (`/` shortcut, instant client-side filtering across `ALL_PAGES`) | Authenticated in-app search across live assets, users, and work orders. |
| 3 | **Light & Dark Theme System** | **Functional** | `ThemeToggle.tsx`, `globals.css` (`@custom-variant dark`, CSS variables), pre-hydration script in `layout.tsx` | None for marketing site; extend tokens to authenticated `/app` shell. |
| 4 | **Authentication (`/login`, `/login/another-way`, `/forgot-password`)** | **Partially Implemented** | `AuthExperience.tsx` + `POST /api/auth/login` proxy to `api.themagictracker.com/api/web/session/login` | Local session cookie/JWT storage, protected route middleware, actual OTP email verification & password reset endpoints. |
| 5 | **Signup & Organization Creation (`/signup`, `/signup/create`)** | **Partially Implemented** | `SignupPlanSelector.tsx` (live plan fetch), `AuthExperience.tsx` (full form + client validation), `/signup/check-email`, `/signup/success` | Backend `POST /api/signup` persistence, email verification token handling, automated tenant provisioning. |
| 6 | **Organization Management** | **Missing** | Marketing pages & `AuthExperience` org-name/short-name/country/currency inputs only | Org settings CRUD, departments, locations hierarchy, custom fields, workspace switcher. |
| 7 | **Role-Based Access Control (RBAC)** | **Missing** | Documented in copy (Admin, Manager, Staff, Technician, Auditor) | Server-side role middleware, permission guards, user invite & role assignment APIs/UI. |
| 8 | **Application Dashboard** | **UI-Only / Mockup** | `OverviewMockup.tsx` (static sample metrics: `1,284` assets, `72%`, `$412k`) & `LifecycleStorySection.tsx` | Authenticated `/app` dashboard querying real tenant database aggregations. |
| 9 | **Asset Management (Register, Bulk Import/Export, Dead Assets)** | **UI-Only / Mockup** | `LifecycleStackSection.tsx`, `LifecycleStorySection.tsx`, `/platform/asset-register` content page | Full PostgreSQL `assets` table, CRUD APIs, CSV/Excel parser & exporter, custom columns, dead-asset write-off workflow. |
| 10 | **QR Code Management (Generation & Scanning)** | **Partially Implemented** | Real scannable `<QRCodeSVG>` (`qrcode.react`) on `/login` asset tag sticker; marketing mockups in `BuiltForMovementSection.tsx` | Per-asset QR label generator, batch PDF sticker sheet export, live camera browser QR scanner (`/app/scan`), public/auth scan route. |
| 11 | **Asset Allocations (Check-out / Check-in)** | **UI-Only / Mockup** | `LifecycleStackSection` ("Who holds what") & `OverviewMockup` ("Requests & Allocations") | Allocation ledger table, assign-to-user/department API, return check-in workflow, handover history. |
| 12 | **Preventive Maintenance** | **UI-Only / Mockup** | `OverviewMockup` ("Due soon"), `LifecycleStorySection` ("Operations" 12/3/28, 94%), `/platform/preventive-maintenance` | Recurring schedule engine, technician assignment, overdue alert cron/worker, service log completion. |
| 13 | **Repairs Workflow** | **UI-Only / Mockup** | `OverviewMockup` ("Repair queue") & `LifecycleStackSection` ("Repairs") | Repair request intake, priority/estimate approval flow, vendor & cost tracking, status transitions. |
| 14 | **Consumables & Stock** | **UI-Only / Mockup** | `LifecycleStackSection` ("Consumables" / Stock levels) | Inventory stock quantity tracking, reorder-threshold alerts, department consumption logs. |
| 15 | **Loss & Damage Recovery** | **UI-Only / Mockup** | `LifecycleStackSection` ("Recovery" / Incidents) | Incident reporting, investigation workflow, insurance/recovered amount tracking. |
| 16 | **Asset Audits** | **UI-Only / Mockup** | `BuiltForMovementSection` ("Audits that finish" `68%`, `412 of 604`) | Audit cycle creation, QR scan verification, discrepancy flagging, audit sign-off report. |
| 17 | **Depreciation & Valuations** | **UI-Only / Mockup** | `BuiltForMovementSection` (`AnimatedDepreciationChart`) | Straight-line / declining-balance calculation engine, book-value schedule, asset write-off integration. |
| 18 | **Procurement** | **Missing** | Plan flag `has_procurement` in `LivePlan` (`src/lib/api.ts`) & feature pages | Purchase requests, PO generation, vendor records, receiving-to-asset-register conversion. |
| 19 | **Reports & Exports (PDF / Excel / CSV)** | **Missing** | Marketing pages & scheduled report descriptions | On-demand CSV/Excel/PDF report builder, scheduled email report worker. |
| 20 | **Subscription & Billing** | **Partially Implemented** | `GET /api/plans` live proxy to `api.themagictracker.com/api/web/billing/plans` + `PricingSection.tsx` | Payment gateway integration (Stripe/Checkout), webhook handler, plan quota enforcement (`max_assets`, `max_users`, `max_locations`). |
| 21 | **Email & Android Integrations** | **Partially Implemented** | `GET /api/android-release` live HEAD proxy (`x-app-version-name`, APK URL) + `ContactForm.tsx` (`mailto:` builder) | Transactional email service (SMTP/Resend/SES) for invites/alerts/reports; REST API key management; mobile API auth endpoints. |
