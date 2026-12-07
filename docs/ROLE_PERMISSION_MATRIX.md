# The Magic Tracker — Role & Permission Matrix (Audit & Target RBAC)

**Audit Date:** 2026-12-05

---

## 1. Current Repository RBAC State

- **Documented Roles (in `src/app/page.tsx`, `src/data/pages.ts`, `src/data/page-content.ts`):**
  1. **Admin**
  2. **Manager**
  3. **Staff**
  4. **Technician**
  5. **Auditor**
- **Current Enforcement in Repo:** **None (UI/Content-Only).** There is no authentication middleware, session context, route guard, or permission check in this repository because the authenticated workspace (`/app/*`) has not been implemented here yet.

---

## 2. Target Multi-Tenant Role-Permission Matrix

Every permission below must be checked **server-side** against `(userId, organizationId, role)` on every API request and page load:

| Module / Action | Admin | Manager | Staff | Technician | Auditor |
|---|:---:|:---:|:---:|:---:|:---:|
| **Organization & Billing Settings** | Full | Read | — | — | Read |
| **User & Role Management** | Full | Invite/View | — | — | Read |
| **Locations, Departments & Custom Fields** | Full | Manage | Read | Read | Read |
| **Asset Register (View / Search / QR Scan)** | Full | Full | Own / Dept | Assigned / All | Read-Only |
| **Asset Register (Create / Edit / Import / Dispose)** | Full | Full | — | — | — |
| **Asset Requests (Submit)** | Yes | Yes | Yes | Yes | — |
| **Requests & Allocations (Approve / Assign / Return)** | Full | Full | — | — | Read |
| **Preventive Maintenance (Schedule / Assign)** | Full | Full | — | Read | Read |
| **Preventive Maintenance (Complete / Log Service)** | Full | Full | — | Full | Read |
| **Repairs (Report Issue)** | Yes | Yes | Yes | Yes | Yes |
| **Repairs (Approve Estimates / Vendor / Cost)** | Full | Full | — | Update Work | Read |
| **Consumables (Manage Stock / Reorder)** | Full | Full | Request | Consume | Read |
| **Recovery / Incident Reports** | Full | Full | Report | Report | Read |
| **Field Audits (Run / Verify via QR / Flag)** | Full | Full | — | Assist | Full |
| **Depreciation & Financial Valuations** | Full | Read | — | — | Read |
| **Procurement (Vendors & Purchase Orders)** | Full | Create/Approve | — | — | Read |
| **Reports & Scheduled Email Exports** | Full | Export/Schedule | — | — | Export |
| **Activity Log / Audit Trail** | Read-Only | Read-Only | — | — | Read-Only |
| **REST API Keys** | Full | — | — | — | — |

---

## 3. Organization Isolation Rules

1. **Zero Cross-Tenant Leakage:** Every API handler must derive `organization_id` from the authenticated session (not from URL query parameters or request body).
2. **Scoped QR Links:** Scanning a public/short QR URL must either require an authenticated session belonging to that asset's `organization_id` or expose only non-sensitive public tag metadata (if configured).
3. **Audit Trail Immutability:** `activity_logs` must be append-only (`INSERT` only; no `UPDATE` or `DELETE` endpoints for any role, including Admin).
