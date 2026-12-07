export const SITE_CONFIG = {
  name: "The Magic Tracker",
  domain: "https://themagictracker.com",
  apiDomain: "https://api.themagictracker.com",
  tagline: "Every asset your organization owns, in one place.",
  positioning: "Better than a spreadsheet, lighter than a CMMS.",
  supportEmail: "support@1xl.com",
  phones: [
    { label: "Toll-free", display: "800 1234 1234", href: "tel:80012341234" },
    { label: "Mobile", display: "+971 56 360 1234", href: "tel:+971563601234" },
  ],
  address: {
    lines: ["Floor 141, Burj Khalifa", "Downtown, Dubai, UAE"],
    poBox: "P.O. Box 191234",
  },
  legalEffectiveDate: "15 October 2026",
} as const;

export interface MegaMenuColumn {
  heading: string;
  hubHref: string;
  hubLabel: string;
  links: { label: string; href: string; desc?: string }[];
}

export interface NavItem {
  id: string;
  label: string;
  href: string;
  columns: MegaMenuColumn[];
}

export const NAV_ITEMS: NavItem[] = [
  {
    id: "platform",
    label: "Platform",
    href: "/platform",
    columns: [
      {
        heading: "Core Modules",
        hubHref: "/platform",
        hubLabel: "All 25 platform pages",
        links: [
          { label: "Operations Dashboard", href: "/platform/dashboard", desc: "Live KPIs, allocations & portfolio value" },
          { label: "Asset Register", href: "/platform/asset-register", desc: "Tags, serials, categories & live status" },
          { label: "Allocations", href: "/platform/allocations", desc: "Handover records, returns & custody" },
          { label: "Preventive Maintenance", href: "/platform/preventive-maintenance", desc: "Recurring schedules & overdue alerts" },
          { label: "Repairs Management", href: "/platform/repairs", desc: "Priority queues, estimates & vendors" },
          { label: "Consumables & Thresholds", href: "/platform/consumables", desc: "Stock levels & low-stock alerts" },
        ],
      },
      {
        heading: "Lifecycle & Compliance",
        hubHref: "/features",
        hubLabel: "All 40 feature pages",
        links: [
          { label: "QR Label Generation", href: "/features/qr-label-generation", desc: "Single & batch printable QR labels" },
          { label: "Browser & Android Scanning", href: "/features/browser-qr-scanning", desc: "Scan with any phone camera" },
          { label: "Field Audits & Cycles", href: "/platform/field-audits", desc: "Physical verification & discrepancies" },
          { label: "Depreciation & GST Credit", href: "/platform/depreciation", desc: "Book values without formulas" },
          { label: "Loss & Damage Recovery", href: "/platform/recovery", desc: "Incidents, investigations & claims" },
          { label: "Dead Assets & Write-Offs", href: "/platform/dead-assets", desc: "Retirements, disposals & reinstatements" },
        ],
      },
    ],
  },
  {
    id: "workflows",
    label: "Workflows",
    href: "/workflows",
    columns: [
      {
        heading: "Operational Workflows",
        hubHref: "/workflows",
        hubLabel: "All 30 workflow pages",
        links: [
          { label: "Request, Approve & Allocate", href: "/workflows/request-approve-allocate", desc: "One-click approvals & instant custody" },
          { label: "Employee Onboarding", href: "/workflows/employee-onboarding", desc: "Provision gear for new joiners" },
          { label: "Offboarding & Exit Clearance", href: "/workflows/employee-offboarding", desc: "Reclaim assets before departure" },
          { label: "Bulk QR Rollout", href: "/workflows/bulk-qr-rollout", desc: "Tag offices and campuses fast" },
          { label: "End-to-End Repair Workflow", href: "/workflows/repair-approval-workflow", desc: "Triage, estimate approval & vendor billing" },
          { label: "Physical Audit Cycle", href: "/workflows/annual-audit-cycle", desc: "Verify assets across every site" },
        ],
      },
      {
        heading: "Analytics & Connectivity",
        hubHref: "/analytics",
        hubLabel: "All 30 analytics pages",
        links: [
          { label: "Scheduled PDF & Excel Reports", href: "/analytics/scheduled-pdf-excel-reports", desc: "Daily, weekly & monthly email delivery" },
          { label: "Immutable Activity Log", href: "/analytics/activity-log-monitoring", desc: "Every change and QR scan recorded" },
          { label: "REST API & API Keys", href: "/integrations/rest-api", desc: "Connect internal systems securely" },
          { label: "HR & Recruitment Sync", href: "/integrations/hr-systems", desc: "Joiners, leavers & sync logs" },
          { label: "Gmail & Custom SMTP", href: "/integrations/custom-smtp", desc: "Send notifications from your domain" },
          { label: "Android Field App", href: "/get-the-app", desc: "Faster scanning & photo capture" },
        ],
      },
    ],
  },
  {
    id: "solutions",
    label: "Solutions",
    href: "/solutions",
    columns: [
      {
        heading: "By Industry",
        hubHref: "/solutions",
        hubLabel: "All 30 solution pages",
        links: [
          { label: "IT Departments", href: "/solutions/it-departments", desc: "Laptops, monitors, warranties & onboarding" },
          { label: "Facilities Management", href: "/solutions/facilities", desc: "Furniture, HVAC, electrical & vendors" },
          { label: "Manufacturing", href: "/solutions/manufacturing", desc: "Machinery, service history & spare parts" },
          { label: "Healthcare", href: "/solutions/healthcare", desc: "Medical devices, calibration & serial tracing" },
          { label: "Education & Campuses", href: "/solutions/education", desc: "Multi-campus classroom & lab gear" },
          { label: "Finance & Audit", href: "/solutions/finance-audit", desc: "Valuations, depreciation & exports" },
        ],
      },
      {
        heading: "Governance & Roles",
        hubHref: "/roles",
        hubLabel: "All 15 role & admin pages",
        links: [
          { label: "Security & Data Isolation", href: "/security", desc: "Server-checked org separation & bcrypt" },
          { label: "Role-Based Access Control", href: "/security/role-based-access", desc: "Admins, Managers, Staff, Techs & Auditors" },
          { label: "Multi-Company Groups", href: "/features/multi-company-groups", desc: "Separate ownership across subsidiaries" },
          { label: "Sites, Floors & Rooms", href: "/features/locations-hierarchy", desc: "Model every physical location" },
          { label: "Compare vs. Sheets & CMMS", href: "/compare", desc: "See where The Magic Tracker sits" },
        ],
      },
    ],
  },
  {
    id: "resources",
    label: "Resources",
    href: "/guides",
    columns: [
      {
        heading: "Guides & Documentation",
        hubHref: "/guides",
        hubLabel: "All 30 guide pages",
        links: [
          { label: "Quickstart: Set Up in an Afternoon", href: "/guides/quickstart-same-day", desc: "Launch live tracking the same day" },
          { label: "Importing Your First Spreadsheet", href: "/guides/import-spreadsheet", desc: "CSV & Excel column mapping" },
          { label: "Printing & Applying QR Labels", href: "/guides/print-qr-labels", desc: "Single & batch label workflows" },
          { label: "Running Your First Field Audit", href: "/guides/running-field-audit", desc: "Verify assets with QR scans" },
          { label: "Configuring Approval Workflows", href: "/guides/approval-workflows", desc: "Company & amount-threshold rules" },
          { label: "Generating & Using API Keys", href: "/guides/api-keys-usage", desc: "REST API authentication guide" },
        ],
      },
      {
        heading: "Playbooks, FAQ & Glossary",
        hubHref: "/resources",
        hubLabel: "Playbooks, FAQs & Glossary",
        links: [
          { label: "Why Spreadsheets Fail at Scale", href: "/resources/why-spreadsheets-fail", desc: "Move beyond static trackers" },
          { label: "Building an Audit-Ready Register", href: "/resources/audit-ready-register", desc: "Data hygiene & mandatory fields" },
          { label: "Frequently Asked Questions", href: "/faq", desc: "All 10 FAQ topic hubs" },
          { label: "Asset Management Glossary", href: "/glossary", desc: "Plain-English terminology" },
          { label: "Contact & Support", href: "/contact", desc: "Send our team a support request" },
        ],
      },
    ],
  },
];

export const PRICING_PLANS = [
  {
    id: "beginner",
    name: "Beginner",
    badge: "Free forever",
    summary: "For small organizations getting started with asset tracking.",
    monthlyLabel: "Free",
    yearlyLabel: "Free",
    note: "Start without a contract or a credit card.",
    ctaLabel: "Start for free",
    ctaHref: "/signup?plan=beginner",
    featured: false,
    features: [
      { label: "Core asset register & status tracking", included: true },
      { label: "QR label generation & browser scanning", included: true },
      { label: "CSV & Excel import and export", included: true },
      { label: "Allocations & return check-in", included: true },
      { label: "Asset audits & audit cycles", included: false },
      { label: "Scheduled PDF & Excel reports", included: false },
      { label: "Depreciation & book value tracking", included: false },
      { label: "Procurement & bulk QR export", included: false },
    ],
  },
  {
    id: "pro",
    name: "Pro",
    badge: "Most popular",
    summary: "For growing organizations that need audits, reports and depreciation.",
    monthlyLabel: "Pro Monthly",
    yearlyLabel: "Pro Yearly",
    note: "Live plan pricing configured in workspace signup.",
    ctaLabel: "Choose Pro",
    ctaHref: "/signup?plan=pro",
    featured: true,
    features: [
      { label: "Everything in Beginner, higher limits", included: true },
      { label: "Asset audits & field verifications", included: true },
      { label: "Lifecycle & scheduled PDF/Excel reports", included: true },
      { label: "Depreciation & useful life defaults", included: true },
      { label: "Document & invoice storage", included: true },
      { label: "Advanced filters & custom columns", included: true },
      { label: "Bulk QR label export", included: false },
      { label: "Procurement workflows", included: false },
    ],
  },
  {
    id: "premium",
    name: "Premium",
    badge: "Full platform",
    summary: "For large operations that need every feature, with no limits.",
    monthlyLabel: "Premium Monthly",
    yearlyLabel: "Premium Yearly",
    note: "Custom enterprise terms available via support@1xl.com.",
    ctaLabel: "Choose Premium",
    ctaHref: "/signup?plan=premium",
    featured: false,
    features: [
      { label: "All modules & unlimited scale", included: true },
      { label: "Asset audits, cycles & discrepancies", included: true },
      { label: "Scheduled reports with To, CC & BCC", included: true },
      { label: "Depreciation & GST input credit", included: true },
      { label: "Document vault & warranty letters", included: true },
      { label: "Advanced filters & custom columns", included: true },
      { label: "Bulk QR export & Android field app", included: true },
      { label: "Procurement, vendors & REST API", included: true },
    ],
  },
] as const;

export const COMPARISON_ROWS = [
  { capability: "Live asset status", detail: "Know whether each asset is available, allocated or in service.", us: true, sheets: false, cmms: true },
  { capability: "Built-in QR labels and scanning", detail: "Print labels and scan them with any phone camera.", us: true, sheets: false, cmms: true },
  { capability: "Recurring preventive maintenance", detail: "Recurring service, with reminders before it is due.", us: true, sheets: false, cmms: true },
  { capability: "Request and approval workflow", detail: "Requests, approvals and allocation in one flow.", us: true, sheets: false, cmms: false },
  { capability: "Depreciation and financial reports", detail: "Book values and cost reports without a formula.", us: true, sheets: false, cmms: false },
  { capability: "History of every change", detail: "See who changed what, and when.", us: true, sheets: false, cmms: true },
  { capability: "Currency and locale per organization", detail: "Prices and dates the way your organization uses them.", us: true, sheets: true, cmms: false },
  { capability: "Set up in an afternoon", detail: "Import a spreadsheet and start the same day.", us: true, sheets: true, cmms: false },
  { capability: "Free plan for small organizations", detail: "Start without a contract or a credit card.", us: true, sheets: true, cmms: false },
] as const;

export const HOMEPAGE_FAQS = [
  {
    q: "How quickly can my organization get started?",
    a: "Most organizations are tracking assets the same day. Create your organization, import your existing list from a spreadsheet or add assets by hand, invite your colleagues and print QR labels.",
  },
  {
    q: "Can I import my existing asset data?",
    a: "Yes. Upload a CSV or Excel file and map its columns to asset tag, name, category, brand, location, purchase date, cost and your own custom fields.",
  },
  {
    q: "Does it support QR codes?",
    a: "Yes. Generate QR labels for single assets or in batches. Anyone can scan a label with their phone camera to see the asset or report a problem - nothing to install. For staff in the field there is also an Android app with faster scanning and photo capture.",
  },
  {
    q: "How does pricing work?",
    a: "Each plan sets how many assets, users and locations you can have, and which features are included. The Beginner plan is free. You can change plans at any time from your account.",
  },
  {
    q: "How is my data protected?",
    a: "Your organization's data is only ever served to members of your organization, checked on our server for every request. Passwords are stored as hashes, access follows each person's role, and every change is logged.",
  },
  {
    q: "Do you offer plans for larger organizations?",
    a: "Yes - contact us at support@1xl.com and we will put together a plan that fits.",
  },
  {
    q: "What happens if I cancel?",
    a: "You can cancel from your account settings. Your data stays available until the end of the billing period, and you can export your records before you leave.",
  },
  {
    q: "Is there an API?",
    a: "Yes. Organizations can create API keys and connect their own systems through our REST API.",
  },
] as const;

export const FOOTER_COLUMNS = [
  {
    title: "Platform",
    links: [
      { label: "Platform Overview", href: "/platform" },
      { label: "Asset Register", href: "/platform/asset-register" },
      { label: "Allocations", href: "/platform/allocations" },
      { label: "Preventive Maintenance", href: "/platform/preventive-maintenance" },
      { label: "Repairs Management", href: "/platform/repairs" },
      { label: "Field Audits", href: "/platform/field-audits" },
      { label: "Depreciation & GST", href: "/platform/depreciation" },
    ],
  },
  {
    title: "Capabilities",
    links: [
      { label: "All 40 Features", href: "/features" },
      { label: "QR Label Generation", href: "/features/qr-label-generation" },
      { label: "CSV & Excel Import", href: "/features/csv-excel-import" },
      { label: "Approval Workflows", href: "/features/approval-workflows" },
      { label: "Workflows Directory", href: "/workflows" },
      { label: "Analytics & Reports", href: "/analytics" },
      { label: "Integrations & API", href: "/integrations" },
    ],
  },
  {
    title: "Solutions & Guides",
    links: [
      { label: "IT Departments", href: "/solutions/it-departments" },
      { label: "Facilities", href: "/solutions/facilities" },
      { label: "Manufacturing", href: "/solutions/manufacturing" },
      { label: "Healthcare", href: "/solutions/healthcare" },
      { label: "Education", href: "/solutions/education" },
      { label: "Finance & Audit", href: "/solutions/finance-audit" },
      { label: "Quickstart Guide", href: "/guides/quickstart-same-day" },
    ],
  },
  {
    title: "Company & Legal",
    links: [
      { label: "Pricing & Plans", href: "/pricing" },
      { label: "Get the Android App", href: "/get-the-app" },
      { label: "Security & Privacy", href: "/security" },
      { label: "FAQ & Glossary", href: "/faq" },
      { label: "Contact Support", href: "/contact" },
      { label: "Privacy Policy", href: "/privacy" },
      { label: "Terms of Service", href: "/terms" },
      { label: "Cookie Policy", href: "/cookies" },
    ],
  },
] as const;
