# The Magic Tracker — Implementation Roadmap

**Audit Date:** 2026-12-05  
**Current Repository State:** Marketing website + 300-page SSG SEO architecture + Dark/Light theme + 3 live API proxy routes (`/api/plans`, `/api/android-release`, `/api/auth/login`). No database, ORM, session middleware, or authenticated `/app` workspace exists in this repo yet.

---

## Recommended Next Development Phase

**Immediate Next Phase → Phase 1: Foundation — PostgreSQL, Auth Sessions & Multi-Tenant App Shell (`/app`)**

Before building individual operational modules (Assets, Maintenance, Audits), the repository needs a real persistence layer, session cookie/JWT authentication, and organization-scoped RBAC middleware so every module is built on secure tenant isolation from day one.

---

## Phased Roadmap

### Phase 1: Database, Authentication & Multi-Tenant App Shell (Weeks 1–2)
- Add PostgreSQL + ORM (Drizzle ORM or Prisma) and `.env.example` (`DATABASE_URL`, `AUTH_SECRET`, `SMTP_*`).
- Implement core tables: `organizations`, `users`, `organization_members`, `sessions`, `locations`, `departments`.
- Upgrade `/api/auth/login` to issue HttpOnly, Secure, SameSite session cookies (or connect seamlessly to `api.themagictracker.com` session cookies) and add `/api/auth/signup`, `/api/auth/verify-email`, `/api/auth/logout`, `/api/auth/me`.
- Build Next.js `middleware.ts` protecting `/app/*` routes and injecting `organizationId` + `role` context.
- Build `/app` authenticated shell (sidebar navigation, organization header, user menu, theme toggle).

### Phase 2: Core Asset Register, QR Labels & Allocations (Weeks 3–4)
- Implement `assets`, `categories`, `allocations`, `asset_requests`, and `activity_logs` tables.
- Build `/app/assets` (search, filters, custom fields, CSV/Excel import & export, dead-asset write-off).
- Build QR label generator (single & batch printable PDF sheets) + browser camera QR scanner (`/app/scan`).
- Build `/app/allocations` and `/app/requests` (request → one-click approve → assign → return check-in).

### Phase 3: Operations — Maintenance, Repairs, Consumables & Recovery (Weeks 5–6)
- Implement `maintenance_schedules`, `maintenance_logs`, `repairs`, `consumables`, and `recovery_incidents`.
- Build `/app/maintenance` (recurring schedules, technician assignment, overdue alerts).
- Build `/app/repairs` (priority queue, estimate approval, vendor & cost tracking).
- Build `/app/consumables` (stock levels, low-stock alerts) and `/app/recovery` (lost/damaged incident tracking).

### Phase 4: Audits, Depreciation, Procurement & Reporting (Weeks 7–8)
- Implement `/app/audits` (cycle creation, QR scan verification, discrepancy flagging).
- Implement depreciation engine (straight-line / declining-balance valuations) and `/app/procurement` (vendors, POs).
- Build `/app/reports` (CSV/Excel/PDF exports + scheduled email reports via SMTP) and REST API key management.

### Phase 5: Billing Enforcement, Security Hardening & Automated Testing (Weeks 9–10)
- Enforce `LivePlan` quotas (`max_assets`, `max_users`, `max_locations`, `qr_batch_limit`, feature flags) server-side and connect Stripe/payment webhooks.
- Add security headers (`CSP`, `X-Frame-Options`, `X-Content-Type-Options`) in `next.config.ts`.
- Add Vitest unit/integration tests (RBAC & tenant isolation) and Playwright E2E tests for core workflows.
