# Component Architecture — The Magic Tracker

| Component | Path | Type | Responsibility |
|---|---|---|---|
| `Header` | `src/components/Header.tsx` | Client | Sticky header, 4 multi-column mega-menus, Search trigger, Sign In, CTA, mobile drawer |
| `SearchModal` | `src/components/SearchModal.tsx` | Client | `Ctrl+K` instant search across all 300 pages |
| `Footer` | `src/components/Footer.tsx` | Server | Brand block, `support@1xl.com`, Dubai address, 4 directory columns, legal links |
| `OverviewMockup` | `src/components/OverviewMockup.tsx` | Client | Interactive 4-tab product preview (`Overview`, `Assets`, `Maintenance`, `Requests`) |
| `PricingSection` | `src/components/PricingSection.tsx` | Client | Monthly/Yearly billing toggle + Beginner, Pro, Premium plan cards |
| `FaqAccordion` | `src/components/FaqAccordion.tsx` | Client | Accessible FAQ accordion with `aria-expanded` & `aria-controls` |
| `Breadcrumbs` | `src/components/Breadcrumbs.tsx` | Server | Semantic breadcrumb navigation (`Home > Category > Page`) |
| `CtaSection` | `src/components/CtaSection.tsx` | Server | High-contrast `#0A1D3C` conversion band |
| `ContactForm` | `src/components/ContactForm.tsx` | Client | Validated support request builder targeting `support@1xl.com` |
