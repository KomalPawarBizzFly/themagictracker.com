# Technical Architecture — The Magic Tracker

- **Framework:** Next.js 16.5 (App Router, Turbopack) with React 19 and TypeScript 5.8 (`strict: true`).
- **Styling:** Tailwind CSS v4 (`@tailwindcss/postcss`) with CSS custom properties for The Magic Tracker brand palette (`#10A874`, `#3DD598`, `#078059`, `#099E9A`, `#0A1D3C`, `#F6F6F3`).
- **Fonts:** `Manrope` (display), `Inter` (body), `JetBrains Mono` (tags/codes) loaded via `next/font/google`.
- **Static Site Generation:**
  - `/` rendered by `src/app/page.tsx`
  - 299 routes rendered statically via `src/app/[...slug]/page.tsx` with `generateStaticParams()` and `dynamicParams = false`
  - `/sitemap-directory` human-readable index
  - `/sitemap.xml` and `/robots.txt` generated via Next.js MetadataRoute API
- **Data Layer:** Single source of truth in `src/data/pages.ts` (300 typed `PageEntry` records), `src/data/page-content.ts` (structured content blocks), and `src/data/site.ts` (navigation, pricing, FAQs, comparison).
