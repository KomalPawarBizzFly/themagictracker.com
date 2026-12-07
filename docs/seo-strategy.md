# SEO Strategy — The Magic Tracker

1. **Unique Metadata Per Route:** Every one of the 300 pages outputs a unique `<title>`, `<meta name="description">`, `<link rel="canonical">`, and Open Graph metadata via `generateMetadata()`.
2. **XML Sitemap & Robots:** `src/app/sitemap.ts` emits all 300 canonical URLs with priority weighting (`1.0` homepage, `0.85` category hubs, `0.7` spoke pages). `src/app/robots.ts` allows indexing and references `/sitemap.xml`.
3. **Internal Linking & Crawlability:**
   - Sticky Mega-Menu links to all primary hubs.
   - Category Hubs list all child spoke pages.
   - Every spoke page includes Breadcrumbs and 4 deterministic Related Pages.
   - Footer links to `/sitemap-directory` for complete crawl depth.
4. **Semantic HTML:** Single `<h1>` per page, logical `<h2>`/`<h3>` hierarchy, `<nav aria-label="Breadcrumb">`, `<main>`, `<footer>`, and descriptive `alt` text on logo assets.
