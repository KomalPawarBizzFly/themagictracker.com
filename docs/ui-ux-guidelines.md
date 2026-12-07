# UI/UX Guidelines — The Magic Tracker

1. **Clarity Over Decoration:** Every visual element—charts, asset tables, QR scan cards, maintenance queues—must represent real Magic Tracker workflows (never generic stock photos or decorative fluff).
2. **Consistent Navigation:**
   - Top-level sticky header with 6 structured mega-menu pillars (`Platform`, `Capabilities`, `Workflows`, `Solutions`, `Resources`, `Pricing`) + `Search` + `Login` + `Get started free`.
   - Every subpage includes semantic breadcrumbs (`Home > Category > Page`), an H1, structured sections, and a "Related Pages" grid so users can traverse all 300 pages effortlessly.
3. **Responsive Discipline (320px–1920px):**
   - Zero horizontal overflow at any viewport.
   - Mobile navigation collapses cleanly into an accessible accordion drawer.
   - Tables wrap in `overflow-x-auto` containers or adapt to stacked cards on small screens.
4. **Accessibility:**
   - Semantic landmarks (`<header>`, `<nav>`, `<main>`, `<article>`, `<footer>`).
   - Strict heading hierarchy (single `<h1>` per page, followed by `<h2>` and `<h3>`).
   - Keyboard-navigable dropdowns, tabs, search modal, and FAQ accordions (`aria-expanded`, `aria-controls`).
   - WCAG AA contrast ratios across all text and status badges.
5. **Interactive Integrity:**
   - Every button, tab, search input, billing toggle, and form control works.
   - Forms validate inputs clearly and direct users to verified destinations (`/signup`, `/contact`, `support@1xl.com`) without faking backend success.
