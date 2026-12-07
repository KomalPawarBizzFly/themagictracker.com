import type { MetadataRoute } from "next";
import { ALL_PAGES } from "@/data/pages";
import { SITE_CONFIG } from "@/data/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return ALL_PAGES.map((page) => ({
    url: `${SITE_CONFIG.domain}${page.slug === "/" ? "" : page.slug}`,
    lastModified: now,
    changeFrequency: page.slug === "/" ? "weekly" : "monthly",
    priority: page.slug === "/" ? 1.0 : page.slug === page.parent ? 0.85 : 0.7,
  }));
}
