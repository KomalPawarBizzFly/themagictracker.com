# Design System — The Magic Tracker

This design system combines **The Magic Tracker's verified brand identity** (Tracker Green, Magic Teal, Deep Navy, Warm Neutrals) with **Jupiter Two's enterprise layout discipline and typography**.

---

## 1. Color Tokens

| Token | Hex | Usage |
|---|---|---|
| `--bg-page` | `#FFFFFF` | Primary page background |
| `--bg-warm` | `#F6F6F3` | Alternating warm neutral bands |
| `--bg-muted` | `#F0F0EC` | Secondary card surfaces, input backgrounds |
| `--bg-navy` | `#0A1D3C` | Deep brand navy for high-contrast badges & dark accents |
| `--ink-primary` | `#111110` | Primary headings & body text |
| `--ink-secondary` | `#4B4B47` | Subheadings & descriptive copy |
| `--ink-muted` | `#7C7C76` | Captions, metadata, timestamps |
| `--border-hairline` | `#E4E4DF` | Card borders, dividers, table rules |
| `--brand-green` | `#10A874` | Primary interactive CTA, active links, focus rings |
| `--brand-green-bright` | `#3DD598` | Highlights, progress fills, dark-mode accent |
| `--brand-green-deep` | `#078059` | Accessible text on soft green badges |
| `--brand-teal` | `#099E9A` | Secondary accent & Magic Teal highlights |
| `--brand-teal-bright` | `#11ADA5` | Logo gradient stop & data visualization accent |
| `--status-success-bg` | `#DFF4E9` | Success / Available / Verified badge background |
| `--status-warning-bg` | `#FBF1DC` | Warning / Due Soon / Pending badge background |
| `--status-warning-ink` | `#A86A06` | Warning badge text |
| `--status-danger-bg` | `#FBE9E1` | Danger / Overdue / High Priority badge background |
| `--status-danger-ink` | `#C2410C` | Danger badge text |

## 2. Typography
- **Display (`font-display`):** `Manrope`, sans-serif — weights 600, 700, 800; tight tracking (`-0.025em`).
- **Body (`font-sans`):** `Inter`, sans-serif — weights 400, 500, 600; base 16px, line-height 1.6.
- **Mono (`font-mono`):** `JetBrains Mono`, monospace — asset tags (`LAP-0412`), API endpoints, status codes.

## 3. Elevation, Radius & Spacing
- **Radii:** `rounded-lg` (8px) for buttons/inputs, `rounded-xl` (12px) for cards, `rounded-2xl` (16px) for feature panels/mockups, `rounded-full` for pills/eyebrows.
- **Shadows:** Crisp 1px `#E4E4DF` borders with subtle `0 1px 3px rgba(17,17,16,0.04)` resting shadow and `0 12px 32px -12px rgba(10,29,60,0.10)` on hover.
- **Grid & Container:** Max width `1240px` (`max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8`).
