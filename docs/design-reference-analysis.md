# Design Reference Analysis — Jupiter Two

**Design Reference URL:** https://jupitor-two.vercel.app/  
**Purpose:** Strictly UI/UX, layout, navigation, typography, and interaction pattern inspiration. Zero business content, branding, or proprietary copy from Jupiter Two is used on The Magic Tracker.

---

## 1. Header & Navigation Architecture
- **Sticky Header (`.site-header`):** Crisp, low-profile top bar with subtle backdrop blur and hairline bottom border on scroll.
- **Brand Slot:** Left-aligned geometric mark + tight display wordmark (`font-display font-extrabold tracking-tight`).
- **Mega-Menu Organization (`.mega-host` -> `.mega` -> `.mega-cols`):**
  - Top-level categories open rich multi-column dropdown panels on hover/click.
  - Each mega-menu column groups 6–8 key pages with concise titles and an `"All N pages"` hub link at the bottom.
  - Right-side primary CTA + secondary Sign In + mobile drawer toggle.

## 2. Typography & Scale
- **Font Pairing:** `Manrope` (Display headings, tight `-0.025em` tracking, weights 700–800), `Inter` (Body copy, 15–16px, line-height 1.6), `Plus Jakarta Sans` (UI labels/badges), and `JetBrains Mono` / monospace (tags, API endpoints, serial codes).
- **Hierarchy:** Clear contrast between eyebrow badges (12px uppercase/semibold), Hero H1 (`44px–56px`), Section H2 (`32px–40px`), Card H3 (`18px–20px`), and muted metadata (`13px`).

## 3. Surface, Spacing & Section Cadence
- **Container Width:** Max-width `1200px–1280px` (`container-x`) with generous horizontal padding (`24px–32px`) and vertical section rhythm (`py-16` to `py-24`).
- **Alternating Surface Rhythm:**
  - Clean white/off-white primary sections alternating with soft tinted bands (`band sec-band`) and subtle hairline borders (`1px solid`).
- **12-Section Homepage Cadence:**
  1. Asymmetric Hero (Copy + Interactive Live UI Preview)
  2. Capability Highlights / Stats Strip
  3. Platform Overview Visual Showcase
  4. Feature Bento / Multi-Card Grid
  5. 3–4 Step Process Band
  6. Deep-Dive Split Showcase (Lifecycle / Maintenance)
  7. Industry & Team Solutions Grid
  8. Reporting, Depreciation & Compliance Band
  9. Role-Based Access & Security Split
  10. Comparison Matrix (Spreadsheets vs. Traditional CMMS vs. Platform)
  11. Interactive FAQ Accordion
  12. Final Conversion CTA + Multi-Column Directory Footer

## 4. Interactive Patterns & Micro-Animations
- Subtle CSS-driven hover elevations, smooth underline/border transitions, interactive tabs inside product mockups, progress-bar reveals, and accessible FAQ accordions with `aria-expanded` and `aria-controls`.
- Respects `prefers-reduced-motion`.

## 5. Multi-Page Architecture Pattern
- Clean hub-and-spoke URL hierarchy (`/platform`, `/features`, `/capabilities`, `/workflows`, `/integrations`, `/solutions`, `/guides`, `/docs`, `/glossary`, `/pricing`, `/support`, `/legal`) where every hub page links cleanly to deep-dive spoke pages with breadcrumbs, table of contents, and related-page cards.
