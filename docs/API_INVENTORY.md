# The Magic Tracker — API Inventory

**Audit Date:** 2026-12-05

---

## 1. Existing Next.js Route Handlers (`src/app/api/`)

All 3 existing endpoints are **stateless proxy routes** forwarding to `https://api.themagictracker.com` (`SITE_CONFIG.apiDomain`) with `Origin: https://themagictracker.com`.

| Local Route | Method | Upstream Endpoint | Caching / Timeout | Consumer | Status |
|---|---|---|---|---|---|
| `/api/plans` | `GET` | `GET https://api.themagictracker.com/api/web/billing/plans` | `next: { revalidate: 300 }` (5 min) | `fetchLivePlans()` in `src/lib/api.ts` → `PricingSection.tsx`, `SignupPlanSelector.tsx` | **Functional** (falls back to `{ plans: [] }` on failure) |
| `/api/android-release` | `GET` | `HEAD https://api.themagictracker.com/api/v1/app/download/android` | `next: { revalidate: 300 }` (5 min) | `fetchAndroidRelease()` in `src/lib/api.ts` → `AndroidReleaseCard.tsx` | **Functional** (reads `x-app-version-name`, `x-app-version-code`, `content-length`) |
| `/api/auth/login` | `POST` | `POST https://api.themagictracker.com/api/web/session/login` | Dynamic (`no-store`) | `AuthExperience.tsx` login form | **Partially Implemented** (forwards JSON response & status code; does not yet set/manage local HttpOnly session cookies) |

---

## 2. Client-Side API Wrapper (`src/lib/api.ts`)

- `fetchWithTimeout(url, init, timeoutMs = 4500)`: Uses `AbortController` to prevent UI stalls.
- `fetchLivePlans()`: Returns `LivePlan[] | null`.
- `fetchAndroidRelease()`: Returns `AndroidRelease | null`.

---

## 3. External Redirections (Not Local APIs)

In `AuthExperience.tsx`:
- `signup-create`, `another-way` (OTP code), and `forgot-password` currently validate fields client-side and open the corresponding `https://themagictracker.com/...` URL via `window.open(...)` rather than calling local API endpoints.

---

## 4. Duplicate / Redundant APIs

- **No duplicate API routes** were found in `src/app/api/`.
- Note: `PricingSection.tsx` and `SignupPlanSelector.tsx` both fetch `/api/plans` independently on mount; they share `fetchLivePlans()` from `src/lib/api.ts` (cleanly factored, though server-component prefetching could eliminate the client loading skeleton).

---

## 5. Missing SaaS APIs Required for Full Platform

| Domain | Required Endpoints |
|---|---|
| **Auth & Session** | `POST /api/auth/signup`, `POST /api/auth/verify-email`, `POST /api/auth/otp/send`, `POST /api/auth/otp/verify`, `POST /api/auth/logout`, `GET /api/auth/me` |
| **Organization & RBAC** | `GET/PATCH /api/org`, `GET/POST/PATCH /api/org/members`, `GET/POST /api/org/locations`, `GET/POST /api/org/departments` |
| **Assets & QR** | `GET/POST /api/assets`, `GET/PATCH/DELETE /api/assets/[id]`, `POST /api/assets/import`, `GET /api/assets/export`, `GET /api/assets/[id]/qr` |
| **Operations** | `/api/allocations`, `/api/requests`, `/api/maintenance`, `/api/repairs`, `/api/consumables`, `/api/recovery`, `/api/audits`, `/api/procurement` |
| **Analytics & Billing** | `/api/dashboard/summary`, `/api/reports/export`, `/api/reports/schedules`, `/api/billing/checkout`, `/api/billing/webhook` |
