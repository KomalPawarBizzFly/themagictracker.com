# The Magic Tracker — Database Architecture (Audit & Target Design)

**Audit Date:** 2026-12-05

---

## 1. Current Repository Database State (Verified)

- **PostgreSQL / Database Connection:** **None configured in this repository.**
- **ORM / Query Builder:** **None installed** (verified `package.json`: no `pg`, `prisma`, `drizzle-orm`, `typeorm`, `sequelize`, or `mongoose`).
- **Migrations / Schema Files:** **None exist.**
- **Environment Variables:** No `.env`, `.env.local`, or `DATABASE_URL` file exists in the repository.
- **Data Storage Currently Used:**
  - Static TypeScript arrays/objects (`src/data/pages.ts`, `src/data/page-content.ts`, `src/data/site.ts`).
  - Live read/auth calls proxy over HTTPS to `https://api.themagictracker.com`.

---

## 2. Recommended Target PostgreSQL Schema (for SaaS Application Buildout)

To support all required B2B SaaS modules with strict **organization-level isolation**, the next phase should introduce PostgreSQL (e.g., via Drizzle ORM or Prisma) with the following core tables:

### Core Tenant, Auth & RBAC Tables
1. `organizations`: `id (uuid PK)`, `name`, `short_name`, `industry`, `country_code`, `currency_code`, `plan_id`, `billing_cycle`, `subscription_status`, `created_at`
2. `users`: `id (uuid PK)`, `email (unique)`, `password_hash (bcrypt)`, `full_name`, `phone`, `email_verified_at`, `created_at`
3. `organization_members`: `id (uuid PK)`, `organization_id (FK -> organizations.id)`, `user_id (FK -> users.id)`, `role (enum: admin | manager | staff | technician | auditor)`, `department_id`, `status`, `created_at`
4. `sessions` / `auth_tokens`: `id`, `user_id`, `organization_id`, `token_hash`, `expires_at`, `type (session | email_otp | password_reset | email_verify)`

### Organization Structure & Asset Core Tables
5. `locations`: `id`, `organization_id`, `parent_id (nullable self-FK for site/floor/room)`, `name`, `code`
6. `departments`: `id`, `organization_id`, `name`
7. `categories`: `id`, `organization_id`, `name`, `depreciation_method`, `useful_life_months`
8. `assets`: `id`, `organization_id`, `asset_tag (unique per org)`, `name`, `serial_number`, `brand`, `category_id`, `location_id`, `status (available | allocated | maintenance | retired | disposed)`, `purchase_date`, `purchase_cost`, `salvage_value`, `custom_fields (jsonb)`, `qr_token`, `created_at`

### Lifecycle & Operations Tables
9. `asset_requests`: `id`, `organization_id`, `requester_id`, `asset_id (nullable)`, `category_id`, `urgency`, `reason`, `status (pending | approved | fulfilled | rejected)`, `reviewed_by`, `reviewed_at`
10. `allocations`: `id`, `organization_id`, `asset_id`, `assignee_user_id`, `department_id`, `allocated_by`, `allocated_at`, `returned_at`, `condition_notes`
11. `maintenance_schedules` & `maintenance_logs`: `id`, `organization_id`, `asset_id`, `frequency`, `next_due_date`, `technician_id`, `completed_at`, `cost`, `status`
12. `repairs`: `id`, `organization_id`, `asset_id`, `reported_by`, `priority`, `vendor_name`, `estimated_cost`, `actual_cost`, `approval_status`, `repair_status`
13. `consumables` & `consumable_transactions`: `id`, `organization_id`, `name`, `sku`, `quantity`, `reorder_threshold`, `unit_cost`, `department_id`
14. `recovery_incidents`: `id`, `organization_id`, `asset_id`, `incident_type (lost | damaged)`, `investigation_status`, `recovered_amount`, `notes`
15. `audits` & `audit_items`: `id`, `organization_id`, `title`, `status`, `started_by`, `started_at`, `completed_at`; `audit_items(audit_id, asset_id, verified_by, verified_at, discrepancy_flag)`
16. `purchase_orders` & `vendors` (Procurement): `id`, `organization_id`, `vendor_id`, `po_number`, `status`, `total_amount`
17. `activity_logs` (Immutable Audit Trail): `id`, `organization_id`, `actor_user_id`, `entity_type`, `entity_id`, `action`, `diff (jsonb)`, `created_at`
18. `api_keys` & `scheduled_reports`: `id`, `organization_id`, `key_hash`, `scopes`, `recipients (To/CC/BCC)`, `cadence (daily | weekly | monthly)`

---

## 3. Multi-Tenant Isolation Requirement

Every query against tenant tables (`assets`, `allocations`, `maintenance_*`, `repairs`, `consumables`, `audits`, `activity_logs`, etc.) **must** enforce `WHERE organization_id = $currentOrgId` derived exclusively from the verified server session (never trusted from client request body/query params), reinforced optionally with PostgreSQL Row-Level Security (RLS).
