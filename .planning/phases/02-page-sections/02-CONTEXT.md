# Phase 2: Page Sections - Context

**Gathered:** 2026-04-21
**Status:** Ready for planning

<domain>
## Phase Boundary

Build all visible static sections of the landing page: hero, 6 service cards, trust bar, customer reviews, service area section, and mobile layout. No lead form (Phase 3). This phase is pure front-end markup — Server Components only, no client-side state.

</domain>

<decisions>
## Implementation Decisions

### Design Direction

- **D-01:** Color palette: dark navy/charcoal base (`#0f172a` or equivalent), bright orange accent (`#f97316` or equivalent) for CTAs and highlights. High contrast, bold, trade-service feel — proven conversion pattern for LA local service pages.
- **D-02:** Theme: dark background with light text. Orange used exclusively for CTA buttons, key trust numbers, and section accents.
- **D-03:** Typography: bold, heavy weight headings (Roboto Condensed 700 or similar) for section titles; regular weight body text for readability.

### Font

- **D-04:** Font: Roboto Condensed via `next/font/google` — gives an industrial/trade character that fits a garage door company. Use Roboto Condensed for headings, Roboto for body text. Both loaded via next/font (eliminates external Google Fonts request, satisfies PERF-03).

### Hero Section

- **D-05:** Hero background: stock photo of a technician working on a garage door — sourced from Unsplash/Pexels (free tier). Use `next/image` with `loading="eager"` and `fetchPriority="high"` (satisfies CTA-04). Photo swappable with a single file replacement.
- **D-06:** Hero layout: full-bleed background photo with dark overlay, H1 + subheading + lead form positioned in a card on the right side (desktop) or below headline (mobile). Lead form appears above the fold on desktop (satisfies CTA-03).
- **D-07:** Hero H1: "Garage Door Repair in Los Angeles & Orange County" — exact text per CTA-01.

### Trust Bar Content

- **D-08:** Use realistic placeholder values (easily updated later):
  - Years in business: **12+ Years**
  - Google rating: **4.9 ★**
  - Review count: **(312 Google Reviews)**
  - Response time: **Same-Day Service**
- **D-09:** No license number badge — omit "Licensed & Insured" badge entirely. D-04 from Phase 1 confirmed: no CA contractor license held. Trust is built through reviews and years of experience instead.

### Customer Reviews

- **D-10:** Three review excerpts in placeholder form (name, neighborhood, problem/outcome format). Written in realistic LA local voice. Easy to swap for real reviews. Example format: "Fixed our broken spring same day — [Name], [Neighborhood]".

### Service Cards

- **D-11:** 6 cards in a 2-column grid (desktop) / 1-column (mobile). Each card: icon, title, brief description. Cards per requirements: residential repair, residential installation, opener, commercial, 24/7 emergency, service area.
- **D-12:** Service area card (SVC-06) lists actual city names inline (both LA and OC cities from `lib/business.ts`) — not just "Los Angeles area". This is a server-rendered SEO signal.

### Mobile Layout

- **D-13:** Sticky "Call Now" CTA bar on mobile — appears after scrolling past the hero (satisfies CTA-02). Full-width orange button with `tel:` link. Uses `position: sticky` or scroll-based CSS class (no JS required if possible).
- **D-14:** All sections stack to single column at 375px. No horizontal scroll, no clipped text (satisfies PERF-04).

### Claude's Discretion

- Exact Tailwind v4 class names and color token values
- Icon library or SVG approach for service cards (inline SVG preferred — no extra dependency)
- Exact copy for service card descriptions
- Hero image filename and dimensions (1920×1080 or similar for desktop cover)
- Review content (names, neighborhoods, outcomes — keep LA-authentic)
- Specific responsive breakpoints (mobile-first, Tailwind defaults)

</decisions>

<canonical_refs>
## Canonical References

**Downstream agents MUST read these before planning or implementing.**

### Business Data
- `lib/business.ts` — Single source of truth for name, phone, phoneDisplay, url, hours, serviceCities, ALL_SERVICE_CITIES. Never hardcode these values.

### Project Context
- `.planning/PROJECT.md` — Core value, requirements, constraints
- `.planning/REQUIREMENTS.md` — Phase 2 requirements: CTA-01 through CTA-04, SVC-01 through SVC-06, TRUST-01 through TRUST-04, PERF-03, PERF-04

### Phase 1 Decisions
- `.planning/phases/01-seo-foundation/01-CONTEXT.md` — Locked decisions D-01 through D-16 (especially D-03: no address, D-04: no CA license, D-08: no 'use client' on page.tsx)

### Code Rules
- `./CLAUDE.md` — Critical rules: page.tsx never has 'use client', LeadForm.tsx is the ONLY future Client Component, NAP data from lib/business.ts only, phone numbers must be `<a href="tel:...">`

</canonical_refs>

<code_context>
## Existing Code Insights

### Reusable Assets
- `lib/business.ts` — BUSINESS.name, BUSINESS.phone, BUSINESS.phoneDisplay, ALL_SERVICE_CITIES — use these everywhere, never inline the values
- `app/layout.tsx` — Root layout with metadata; body tag is where sections render
- `app/globals.css` — Tailwind v4 entry point; add CSS custom properties for color tokens here
- `app/page.tsx` — Currently a 2-line placeholder; this is where all sections get assembled

### Established Patterns
- Tailwind v4 with `@import "tailwindcss"` (not v3 directives)
- Server Components only — no `'use client'` anywhere in this phase
- `next/font/google` pattern needed for Roboto Condensed (D-04)
- `next/image` for hero photo (CTA-04)

### Integration Points
- `app/page.tsx` is the single page — all sections render here as imported Server Components
- Phase 3 will add `LeadForm.tsx` as a `'use client'` component inside the hero section — design the hero layout to accommodate it (right column on desktop, stacked on mobile)

</code_context>

<specifics>
## Specific Ideas

- Hero stock photo: search Unsplash for "garage door technician" or "garage door repair" — pick a landscape-orientation photo with a technician in work gear, good for dark overlay treatment
- Review names should feel LA-authentic: mix of LA-adjacent neighborhoods (Silver Lake, Torrance, Irvine, Anaheim, Glendale)
- The sticky mobile CTA should have a phone icon + "Call Now" + the display number "(424) 666-4148"

</specifics>

<deferred>
## Deferred Ideas

- Real photos of team/trucks — content-dependent, swap in after launch
- Before/after gallery — v2 requirement
- Animated counters for trust numbers (years, reviews) — nice-to-have, could be added to a future polish phase
- Video background for hero — performance risk, deferred

</deferred>

---

*Phase: 02-page-sections*
*Context gathered: 2026-04-21*
