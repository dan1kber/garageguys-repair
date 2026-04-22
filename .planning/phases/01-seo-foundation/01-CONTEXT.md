# Phase 1: SEO Foundation - Context

**Gathered:** 2026-04-21
**Status:** Ready for planning

<domain>
## Phase Boundary

Scaffold the Next.js 15 project and wire all SEO infrastructure so every deploy is crawlable from day one. Deliverables: metadata (title, description), LocalBusiness JSON-LD schema, sitemap.xml, robots.txt, canonical URL, and Open Graph tags. No visible UI — this phase is infrastructure only.

</domain>

<decisions>
## Implementation Decisions

### Business Data (lib/business.ts)

- **D-01:** Company name: **Garage Guys**
- **D-02:** Phone: `+14246664148` (display as (424) 666-4148)
- **D-03:** No fixed address — mobile service operation. Omit `address` from JSON-LD; use `areaServed` instead.
- **D-04:** No CA contractor license number — omit license badge from trust bar entirely (Phase 2 concern, but noted here to prevent placeholder being added)
- **D-05:** Hours: 24/7 (`Mo-Su 00:00-23:59` in schema openingHoursSpecification)
- **D-06:** Service area cities:
  - LA: Los Angeles, Pasadena, Burbank, Glendale, Santa Monica, Long Beach, Torrance
  - OC: Anaheim, Santa Ana, Irvine, Huntington Beach, Garden Grove

### Project Scaffold

- **D-07:** Stack: Next.js 15 (App Router) + TypeScript + Tailwind CSS v4 — initialize with `create-next-app` using these options
- **D-08:** `app/page.tsx` must never have `'use client'` — page is a Server Component
- **D-09:** `LeadForm.tsx` will be the only Client Component (Phase 3 concern — note here to prevent accidental client promotion during scaffold)

### SEO Architecture

- **D-10:** Metadata lives in root `app/layout.tsx` using Next.js `generateMetadata()` or the `metadata` export object — title template pattern: `"%s | Garage Guys"` for future pages
- **D-11:** Page-level title (no template suffix): `"Garage Door Repair in Los Angeles & Orange County | Garage Guys"`
- **D-12:** Meta description: under 160 chars, local signal + CTA — e.g. `"Same-day garage door repair & installation in LA and Orange County. Licensed technicians available 24/7. Get a free estimate — we call you back in 1 hour."`
- **D-13:** JSON-LD schema: `LocalBusiness` type rendered in a Server Component as `<script type="application/ld+json">` — NOT via useEffect or client injection
- **D-14:** Canonical URL: `https://garageguys.repair` (non-www)
- **D-15:** `robots.ts` gated on `VERCEL_ENV === 'production'` — production allows crawling, all other environments block indexing
- **D-16:** OG image: static PNG placeholder at `/public/og-image.png` for now (1200×630) — dynamic generation deferred to v2

### Claude's Discretion

- OG image content/design (placeholder acceptable for Phase 1)
- Exact openingHoursSpecification format in JSON-LD (follow schema.org spec)
- `create-next-app` flags (src/ directory, import alias — choose sensible defaults)
- sitemap.ts implementation details (single URL, changeFrequency, priority)

</decisions>

<canonical_refs>
## Canonical References

**Downstream agents MUST read these before planning or implementing.**

### Project Rules
- `CLAUDE.md` — Critical rules: no `use client` on page.tsx, JSON-LD in Server Component, NAP in lib/business.ts, robots.ts production gate

### Requirements
- `.planning/REQUIREMENTS.md` §SEO-01 through SEO-06 — Full requirement list for this phase

### Project Context
- `.planning/PROJECT.md` — Domain, canonical URL, target keywords, conversion model

</canonical_refs>

<code_context>
## Existing Code Insights

### Reusable Assets
- None — greenfield project, no existing code

### Established Patterns
- None yet — this phase establishes the scaffold patterns all subsequent phases follow

### Integration Points
- `lib/business.ts` — NAP data module; Phase 2 and 3 import from here for display and form routing
- `app/layout.tsx` — Root layout with metadata export; Phase 2 adds font config and global styles here
- `app/page.tsx` — Server Component entry point; Phase 2 adds visible sections here

</code_context>

<specifics>
## Specific Ideas

- Company phone must render as `<a href="tel:+14246664148">` everywhere — never plain text (per CLAUDE.md rule for conversion)
- Non-www canonical is explicit: `https://garageguys.repair` — www should 301 redirect (Vercel config)
- No license number badge in Phase 2 trust bar — business does not have a CA license to display

</specifics>

<deferred>
## Deferred Ideas

- Dynamic OG image generation via Next.js `ImageResponse` — v2 enhancement
- Multi-city landing pages (/los-angeles, /orange-county) — v2 per REQUIREMENTS.md
- FAQ schema markup — v2 per REQUIREMENTS.md

</deferred>

---

*Phase: 01-seo-foundation*
*Context gathered: 2026-04-21*
