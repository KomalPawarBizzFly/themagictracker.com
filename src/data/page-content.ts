import { PageEntry } from "./pages";
import { PAGE_DETAILS } from "./page-details";
import { PRIORITY_PAGES } from "./page-details-priority";
import { PAGE_PREPARE } from "./page-prepare";

export interface RichPageContent {
  eyebrow: string;
  lead: string;
  problemTitle: string;
  problemBody: string;
  solutionTitle: string;
  solutionBody: string;
  capabilities: { title: string; detail: string }[];
  steps: { step: string; title: string; detail: string }[];
  faqs: { q: string; a: string }[];
  example?: { title: string; steps: string[] };
  benefits?: string[];
  prepare?: [string, string][];
}

const CATEGORY_CONTEXT: Record<
  string,
  {
    eyebrow: string;
    problemTitle: string;
    solutionTitle: string;
    defaultCaps: { title: string; detail: string }[];
    defaultSteps: { step: string; title: string; detail: string }[];
  }
> = {
  "Platform & Product Overview": {
    eyebrow: "Platform Module",
    problemTitle: "Why teams outgrow spreadsheets for this workflow",
    solutionTitle: "How The Magic Tracker handles it in one workspace",
    defaultCaps: [
      { title: "Organization-isolated records", detail: "Every request is checked on our server against your organization so nobody sees another company's data." },
      { title: "Role-based visibility", detail: "Admins, managers, staff, technicians, and auditors each see and act on what their role allows." },
      { title: "Full activity trail", detail: "Every creation, edit, handover, and QR scan is logged with who made it and when." },
      { title: "CSV & Excel portability", detail: "Import existing spreadsheets with column mapping and export clean records anytime." },
    ],
    defaultSteps: [
      { step: "01", title: "Configure module rules", detail: "Set categories, locations, departments, and role permissions in workspace settings." },
      { step: "02", title: "Import or create records", detail: "Upload CSV/Excel files or add records directly with mandatory field validation." },
      { step: "03", title: "Track & audit continuously", detail: "Monitor live status, scan QR labels in the field, and export PDF or Excel reports." },
    ],
  },
  "Core Features & Capabilities": {
    eyebrow: "Core Capability",
    problemTitle: "The operational bottleneck without structured controls",
    solutionTitle: "Built-in precision without CMMS complexity",
    defaultCaps: [
      { title: "Immediate same-day setup", detail: "Configure in an afternoon without months of consulting or custom scripts." },
      { title: "QR-ready identification", detail: "Link physical equipment directly to digital records via single or batch-printed QR labels." },
      { title: "Consistent data hygiene", detail: "Enforce mandatory fields, custom columns, and category-specific checklists." },
      { title: "Audit-ready history", detail: "Preserve every state transition from purchase and allocation to write-off or reinstatement." },
    ],
    defaultSteps: [
      { step: "01", title: "Enable in organization settings", detail: "Tailor fields, thresholds, or checklist questions to match your internal process." },
      { step: "02", title: "Apply across assets & teams", detail: "Roll out to IT, facilities, or operations teams with role-appropriate access." },
      { step: "03", title: "Review & export", detail: "Filter live views or include metrics in scheduled PDF and Excel reports." },
    ],
  },
  "Tracking, Monitoring & Analytics": {
    eyebrow: "Tracking & Analytics",
    problemTitle: "Blind spots in manual status tracking",
    solutionTitle: "Real-time operational & financial visibility",
    defaultCaps: [
      { title: "Live status & utilization", detail: "See Available, Allocated, Under Maintenance, Retired, and Disposed counts instantly." },
      { title: "Proactive alerts", detail: "Catch overdue preventive maintenance and low-stock thresholds before disruption occurs." },
      { title: "Automated email reporting", detail: "Schedule daily, weekly, or monthly PDF and Excel reports with To, CC, and BCC." },
      { title: "Zero-formula depreciation", detail: "View portfolio acquisition value alongside current depreciated book values." },
    ],
    defaultSteps: [
      { step: "01", title: "Capture live operational events", detail: "Every scan, allocation, service, and repair updates metrics automatically." },
      { step: "02", title: "Filter & inspect anomalies", detail: "Use advanced filters and custom columns to isolate flagged or overdue items." },
      { step: "03", title: "Distribute to stakeholders", detail: "Schedule recurring PDF and Excel exports directly to leadership and finance." },
    ],
  },
  "Workflows, Automation & Processes": {
    eyebrow: "Operational Workflow",
    problemTitle: "Disconnected handoffs across email and chat",
    solutionTitle: "Structured, auditable execution from start to finish",
    defaultCaps: [
      { title: "One-click request & approval", detail: "Route equipment, repair, and procurement requests through company and amount rules." },
      { title: "Condition checklists at every moment", detail: "Capture standardized answers at handover, return, maintenance, and audit." },
      { title: "Automated email notifications", detail: "Send updates via Gmail or your organization's custom SMTP server." },
      { title: "Clear accountability", detail: "Every step records the responsible user, timestamp, and supporting documents." },
    ],
    defaultSteps: [
      { step: "01", title: "Initiate the workflow", detail: "Staff, HR sync, or scheduled triggers create a structured request or task." },
      { step: "02", title: "Review & approve", detail: "Designated approvers sign off based on company and monetary thresholds." },
      { step: "03", title: "Complete & log", detail: "Status, custody, and audit logs update automatically upon completion." },
    ],
  },
  "Integrations & Connectivity": {
    eyebrow: "Integrations & API",
    problemTitle: "Siloed asset records disconnected from daily tools",
    solutionTitle: "Open connectivity with REST API, SMTP, HR sync & mobile",
    defaultCaps: [
      { title: "REST API with scoped API keys", detail: "Connect internal tools using /api/v1/assets, /api/v1/auth/login, and /api/v1/auth/refresh." },
      { title: "Zero-install browser QR scanning", detail: "Any smartphone camera opens asset details and issue reporting immediately." },
      { title: "Android field app", detail: "Faster QR scanning and photo capture for technicians and field auditors." },
      { title: "Gmail & custom SMTP", detail: "Deliver notifications and scheduled PDF/Excel reports through your own mail server." },
    ],
    defaultSteps: [
      { step: "01", title: "Generate keys or connect credentials", detail: "Create API keys or configure SMTP / HR integration settings in Admin." },
      { step: "02", title: "Verify & test connection", detail: "Confirm sync logs, email routing, or authenticated REST responses." },
      { step: "03", title: "Monitor ongoing sync", detail: "Track API key usage and HR sync logs directly from your workspace." },
    ],
  },
  "Use Cases & Industry Applications": {
    eyebrow: "Industry Solution",
    problemTitle: "Operational challenges in distributed physical environments",
    solutionTitle: "Tailored asset control for your team's daily reality",
    defaultCaps: [
      { title: "Multi-site & room hierarchy", detail: "Model campuses, plants, clinics, and offices down to floors and rooms." },
      { title: "Calibration & preventive schedules", detail: "Keep recurring maintenance and inspections on schedule with technician assignment." },
      { title: "Serial & warranty tracing", detail: "Locate any serial number and retrieve attached invoices or warranty letters fast." },
      { title: "Finance & audit alignment", detail: "Export clean depreciation, repair cost, and custody histories anytime." },
    ],
    defaultSteps: [
      { step: "01", title: "Map sites & categories", detail: "Organize locations, departments, and asset categories for your sector." },
      { step: "02", title: "Tag & assign equipment", detail: "Import your register, print batch QR labels, and record custody." },
      { step: "03", title: "Maintain & verify", detail: "Run scheduled services, field audits, and financial exports." },
    ],
  },
};

const FALLBACK_CONTEXT = {
  eyebrow: "The Magic Tracker Guide",
  problemTitle: "Why structured asset governance matters",
  solutionTitle: "Practical clarity built for real organizations",
  defaultCaps: [
    { title: "Single source of truth", detail: "Keep asset registers, maintenance, allocations, and documents in one place." },
    { title: "Built-in QR labels", detail: "Print single or batch QR labels and scan with any phone camera or Android app." },
    { title: "Server-enforced security", detail: "Organization-isolated data, bcrypt password hashing, HTTPS, and role-based access." },
    { title: "No vendor lock-in", detail: "Export your organization's records to CSV or Excel whenever you need them." },
  ],
  defaultSteps: [
    { step: "01", title: "Create your organization", detail: "Start free on the Beginner plan with no credit card required." },
    { step: "02", title: "Import & label assets", detail: "Upload a spreadsheet or add assets manually, then print QR labels." },
    { step: "03", title: "Operate with confidence", detail: "Track custody, maintenance, audits, and depreciation in one place." },
  ],
};

const SLUG_OVERRIDES: Record<string, Partial<RichPageContent>> = {
  "/privacy": {
    eyebrow: "Legal · Effective 15 October 2026",
    lead: "The Magic Tracker is an online service that organizations use to track their assets, maintenance, repairs, allocations, and related records through our website, web app, and Android app.",
    problemTitle: "Data we collect & customer controller role",
    problemBody:
      "Most data in the Service is entered by a subscribing organization (our customer)—such as staff lists, asset records, allocations, maintenance, repairs, audits, and documents. For that data, the customer decides what is collected and why, and we process it on the customer's instructions. For account management, security, support, and operating this website, we collect account details, one-way bcrypt password hashes, QR scan metadata (time, device, browser, and optional browser-permitted location), and technical logs.",
    solutionTitle: "How we use data & optional AI features",
    solutionBody:
      "We use data strictly to provide and secure the Service, send service emails, support customers, and meet legal obligations. Every request is checked on our server against your organization so nobody sees another company's data. Optional AI features use an OpenAI model to suggest information such as asset details read from an invoice, which users review before saving.",
    capabilities: [
      { title: "Account & security data", detail: "Name, email, phone, role, department, and one-way bcrypt password hashes (never readable)." },
      { title: "Organization asset records", detail: "Asset tags, serials, locations, costs, photos, documents, allocations, repairs, and audits." },
      { title: "QR label scan logs", detail: "Time, device, browser type, and optional browser-approved approximate location." },
      { title: "Contact & support records", detail: "Details you send via /contact or support@1xl.com and our replies." },
    ],
  },
  "/terms": {
    eyebrow: "Legal · Effective 15 October 2026",
    lead: "These Terms of Service govern your access to and use of The Magic Tracker website, web app, Android app, and REST API.",
    problemTitle: "Accounts, acceptable use & your Customer Data",
    problemBody:
      "You must be at least 18 (or the age of legal capacity where you live) and provide accurate information. Organization administrators control workspace access and roles. Customer Data belongs to your organization—you may export your records anytime via CSV or Excel. You agree not to probe security, access another organization's data, or resell/reverse-engineer the Service.",
    solutionTitle: "Plans, fees, AI suggestions & disclaimers",
    solutionBody:
      "The Beginner plan is free. Paid plans (Pro and Premium) are billed monthly or yearly and can be upgraded or downgraded anytime. Optional AI-assisted suggestions (such as reading asset details from an invoice) may be incomplete or wrong and must be reviewed before saving. Calculated figures such as depreciation and book values are tools to help you—not accounting, tax, or legal advice.",
    capabilities: [
      { title: "Customer Data ownership", detail: "Records your organization enters belong to your organization and remain exportable." },
      { title: "API & key confidentiality", detail: "API use is subject to these terms and documented limits; keep API keys confidential." },
      { title: "Flexible plan changes", detail: "Upgrade or downgrade anytime; cancel from account settings with access through the paid period." },
      { title: "Advance price notice", detail: "Changes to paid plan prices take effect from the next billing period with advance notice." },
    ],
  },
  "/cookies": {
    eyebrow: "Legal · Storage & Cookies",
    lead: "The Magic Tracker sets one strictly necessary security cookie (mt_files) and uses local browser storage for sign-in sessions, display preferences, and active tab state.",
    problemTitle: "What we store and why",
    problemBody:
      "We set one cookie, mt_files, so uploaded photos and documents only open for people signed in to your organization (read only by our file server and removed on sign-out). Local browser storage holds oatms_webSessions, oatms_currentUser, oatms_switchableUserIds, oatms_known_devices, mt.display, mt.recentColours, search.recent, tmt_cookie_notice_seen, and rentCart/rentCheckout.",
    solutionTitle: "Your choices & third-party content",
    solutionBody:
      "Because this storage is strictly necessary or remembers a choice you made, we do not use analytics tracking cookies. You can clear or block site data in your browser settings anytime (note that blocking it prevents staying signed in or saving theme preferences). Google Fonts and external product feeds use their own policies.",
    capabilities: [
      { title: "mt_files (Cookie)", detail: "Strictly necessary security cookie for organization-scoped photo and document access." },
      { title: "Session & security keys", detail: "oatms_webSessions, oatms_currentUser, oatms_switchableUserIds, and oatms_known_devices." },
      { title: "Display & search preferences", detail: "mt.display, mt.recentColours, and search.recent (cleared when you sign out)." },
      { title: "No analytics tracking", detail: "If non-essential cookies are ever added, this policy will be updated with prior consent." },
    ],
  },
  "/integrations/rest-api": {
    eyebrow: "Developer API · REST",
    lead: "Connect internal tools, asset sync scripts, and MDM workflows to The Magic Tracker using API-key and token-authenticated REST endpoints.",
    problemTitle: "Manual re-entry across internal systems",
    problemBody:
      "Engineering and IT teams often maintain custom scripts, procurement tools, or MDM inventories that drift out of sync with the physical asset register when updates require manual CSV uploads.",
    solutionTitle: "Verified REST endpoints & scoped API keys",
    solutionBody:
      "Create and manage API keys inside your organization settings, authenticate via /api/v1/auth/login and /api/v1/auth/refresh, query or sync assets via /api/v1/assets, and retrieve Android build metadata via /api/v1/app/download/android.",
    capabilities: [
      { title: "POST /api/v1/auth/login", detail: "Authenticate credentials and obtain a short-lived API access token." },
      { title: "POST /api/v1/auth/refresh", detail: "Refresh active API tokens cleanly without re-entering credentials." },
      { title: "GET/POST /api/v1/assets", detail: "Query and synchronize asset register records programmatically." },
      { title: "Organization API Keys", detail: "Create, monitor usage, and revoke scoped keys from Admin settings." },
    ],
  },
  "/platform/asset-register": {
    eyebrow: "Core Module · Asset Register",
    lead: "Every asset from purchase to disposal: tags, serial numbers, categories, brands, locations, custom fields, photos, and live status in one centralized register.",
    problemTitle: "Spreadsheets break as equipment moves",
    problemBody:
      "When laptops, monitors, furniture, and machinery are tracked in static spreadsheets, serial numbers go missing, statuses go stale, and nobody knows which version of the sheet is current.",
    solutionTitle: "One live register with QR labels & bulk import",
    solutionBody:
      "Import your existing CSV or Excel file with interactive column mapping, print single or batch QR labels, enforce mandatory fields, and track Available, Allocated, Under Maintenance, Retired, and Disposed states in real time.",
    capabilities: [
      { title: "Tags & batch QR labels", detail: "Generate unique asset tags and print QR labels individually or in batches." },
      { title: "CSV & Excel import/export", detail: "Map columns to standard and custom fields during import; export anytime." },
      { title: "Smart search & bulk edit", detail: "Find any asset by tag, name, serial, brand, or location and update records in bulk." },
      { title: "Photos, warranties & timeline", detail: "Attach condition photos, generate warranty letters, and inspect full activity history." },
    ],
  },
  "/platform/preventive-maintenance": {
    eyebrow: "Core Module · Preventive Maintenance",
    lead: "Schedule recurring service, assign internal technicians or vendors, and get reminded before any equipment service date slips.",
    problemTitle: "Reactive repairs cost more than planned service",
    problemBody:
      "Without recurring schedules and automated reminders, HVAC filters, printers, UPS batteries, and production machinery only get attention after they break down.",
    solutionTitle: "Recurring intervals, checklists & overdue alerts",
    solutionBody:
      "Define monthly, quarterly, or semi-annual maintenance schedules, assign technicians, attach category-specific checklists, and monitor on-time completion directly from your dashboard.",
    capabilities: [
      { title: "Recurring service cadences", detail: "Set monthly, 3-month, 6-month, or custom recurring maintenance intervals." },
      { title: "Technician assignment", detail: "Assign internal technicians or external service vendors to every scheduled task." },
      { title: "Due-soon & overdue alerts", detail: "Receive proactive notifications before scheduled service dates become overdue." },
      { title: "Full service cost history", detail: "Roll up preventive maintenance and repair costs per asset over its lifetime." },
    ],
  },
};

export function getRichPageContent(page: PageEntry): RichPageContent {
  const ctx = CATEGORY_CONTEXT[page.category] ?? FALLBACK_CONTEXT;
  const audienceLower = page.audience.toLowerCase();
  const override = { ...SLUG_OVERRIDES[page.slug], ...PAGE_DETAILS[page.slug], ...PRIORITY_PAGES[page.slug], prepare: PAGE_PREPARE[page.slug] };

  return {
    eyebrow: override.eyebrow ?? ctx.eyebrow,
    lead:
      override.lead ??
      `${page.purpose}. Built for ${audienceLower} using The Magic Tracker's unified asset tracking, maintenance, and reporting platform.`,
    problemTitle: override.problemTitle ?? ctx.problemTitle,
    problemBody:
      override.problemBody ??
      `When ${audienceLower} rely on disconnected spreadsheets or heavy legacy tools, ${page.title.toLowerCase()} becomes error-prone: ownership goes stale, service dates slip, and audit trails disappear across emails.`,
    solutionTitle: override.solutionTitle ?? ctx.solutionTitle,
    solutionBody:
      override.solutionBody ??
      `The Magic Tracker brings ${page.title.toLowerCase()} into a single organization-isolated workspace. Every update is tied to a verified user role, backed by QR label scanning, and ready for CSV, Excel, or PDF export.`,
    capabilities: override.capabilities ?? ctx.defaultCaps,
    steps: override.steps ?? ctx.defaultSteps,
    example: override.example,
    benefits: override.benefits,
    prepare: override.prepare,
    faqs: override.faqs ?? [
      {
        q: `Who is ${page.title} designed for?`,
        a: `${page.title} is built for ${page.audience} who need clear visibility, role-based access, and audit-ready records without complex setup.`,
      },
      {
        q: "Can we start using this on the free Beginner plan?",
        a: "The Beginner plan is free with no credit card required and covers core asset tracking, QR labels, and CSV/Excel import. Features such as audits, depreciation, scheduled reports, and procurement unlock on Pro and Premium plans.",
      },
      {
        q: "How is our organization's data protected?",
        a: "Every request is checked on our server against your organization so nobody sees another company's data. Passwords use one-way bcrypt hashes, connections use HTTPS, and every change is logged.",
      },
    ],
  };
}
