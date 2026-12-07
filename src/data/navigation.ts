import { PAGE_BY_SLUG, type PageEntry } from "./pages";

/**
 * Public names for the internal `category` values in pages.ts. The data keeps
 * its own values (they drive grouping); only what visitors read changes.
 */
const CATEGORY_LABELS: Record<string, string> = {
  "Company & Main Website": "Company",
  "Platform & Product Overview": "Platform",
  "Core Features & Capabilities": "Features",
  "Tracking, Monitoring & Analytics": "Analytics",
  "Workflows, Automation & Processes": "Workflows",
  "Integrations & Connectivity": "Integrations",
  "Use Cases & Industry Applications": "Solutions",
  "Guides, Tutorials & Documentation": "Guides",
  "Resources & Playbooks": "Resources",
  "FAQs, Help & Glossary": "Help & Glossary",
  "Pricing, Plans & Conversion Pages": "Pricing & Accounts",
  "Support, Contact & Legal Pages": "Support & Legal",
  "Additional Verified Business & Role Pages": "Roles & Settings",
};

export const categoryLabel = (category: string) => CATEGORY_LABELS[category] ?? category;

/** Short breadcrumb name for each page that has pages beneath it. */
const HUB_LABELS: Record<string, string> = {
  "/about": "About",
  "/security": "Security",
  "/platform": "Platform",
  "/features": "Features",
  "/analytics": "Analytics",
  "/workflows": "Workflows",
  "/integrations": "Integrations",
  "/solutions": "Solutions",
  "/guides": "Guides",
  "/resources": "Resources",
  "/faq": "FAQ",
  "/glossary": "Glossary",
  "/pricing": "Pricing",
  "/contact": "Contact & Support",
  "/roles": "Roles & Settings",
};

/** Account and legal pages are grouped for data purposes but belong directly under Home. */
const TOP_LEVEL = /^\/(login|forgot-password|setup|privacy|terms|cookies|legal)(\/|$)/;

/** Hubs between Home and the page, outermost first. */
function ancestorsOf(page: PageEntry): string[] {
  const { slug, parent } = page;
  if (TOP_LEVEL.test(slug)) return [];
  if (slug.startsWith("/security/")) return ["/security"];
  if (slug.startsWith("/about/")) return ["/about"];
  if (slug.startsWith("/glossary/")) return ["/faq", "/glossary"];
  return parent !== "/" && parent !== slug ? [parent] : [];
}

export function breadcrumbsFor(page: PageEntry): { label: string; href?: string }[] {
  return [
    { label: "Home", href: "/" },
    ...ancestorsOf(page).map((href) => ({ label: HUB_LABELS[href] ?? PAGE_BY_SLUG[href].title, href })),
    { label: page.title },
  ];
}
