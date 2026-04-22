---
phase: 02-page-sections
reviewed: 2026-04-22T00:00:00Z
depth: standard
files_reviewed: 9
files_reviewed_list:
  - app/globals.css
  - app/layout.tsx
  - app/page.tsx
  - components/HeroSection.tsx
  - components/TrustBar.tsx
  - components/ServicesSection.tsx
  - components/ReviewsSection.tsx
  - components/ServiceAreaSection.tsx
  - components/StickyMobileCTABar.tsx
findings:
  critical: 0
  warning: 3
  info: 3
  total: 6
status: issues_found
---

# Phase 02: Code Review Report

**Reviewed:** 2026-04-22T00:00:00Z
**Depth:** standard
**Files Reviewed:** 9
**Status:** issues_found

## Summary

All nine files are Server Components (no `'use client'` violations), NAP data is sourced exclusively from `lib/business.ts`, and the JSON-LD block is rendered inline in the Server Component as required. No critical security issues or data-loss risks were found. Three warnings cover an incorrect key-collision risk in `ReviewsSection`, a sticky-positioning constraint that is undocumented at the call site, and a hardcoded accent color value used across multiple component SVGs instead of the theme token. Three info items cover service-area content duplication, a missing accessible label on the sticky CTA, and an incomplete form placeholder that lacks any visible affordance for the user.

---

## Warnings

### WR-01: Non-unique `key` prop in `ReviewsSection` — collision risk if review names repeat

**File:** `components/ReviewsSection.tsx:34`
**Issue:** The `key` prop on each review card uses `review.name` as its value (`key={review.name}`). Reviewer first names plus an initial (e.g., "Marcus T.", "David M.") are likely unique today, but this is a semantically fragile key: a second review by someone with the same name would produce a duplicate key, causing React to silently drop or mis-reconcile one card. Keys in static arrays should be stable and structurally unique, not derived from content that could repeat.
**Fix:** Use the reviewer's array index or a dedicated slug/ID field:
```tsx
// Option A — index-based (safe for static, non-reordered arrays)
{reviews.map((review, i) => (
  <div key={i} className="bg-surface p-6 rounded-lg">

// Option B — add an id field to each review object
{ id: 'marcus-t', quote: '...', name: 'Marcus T.', neighborhood: 'Silver Lake' }
// then: key={review.id}
```

---

### WR-02: `sticky bottom-0` on `StickyMobileCTABar` will silently break if any ancestor gains `overflow:hidden`

**File:** `components/StickyMobileCTABar.tsx:10`
**Issue:** The component comment documents that parent `<main>` and `<body>` must NOT have `overflow:hidden`, but this constraint is invisible to the caller — `app/page.tsx` renders `<StickyMobileCTABar />` inside `<main>` with no comment or guard. If a future developer adds `overflow-hidden` to `<main>` (a common Tailwind instinct when dealing with horizontal scroll), the sticky bar silently stops sticking without any error. The `sticky` positioning constraint is currently documented only inside the component file, not at the usage site.
**Fix:** Add a short comment at the usage site in `app/page.tsx` to make the constraint visible to maintainers:
```tsx
{/* StickyMobileCTABar requires no overflow:hidden on this <main> — do not add overflow-hidden */}
<StickyMobileCTABar />
```

---

### WR-03: SVG accent color hardcoded as `#f97316` across all service card icons

**File:** `components/ServicesSection.tsx:29, 52, 75, 98, 121, 144` (and `components/ReviewsSection.tsx:43`)
**Issue:** Every SVG icon in `ServicesSection` uses `stroke="#f97316"` (and in `ReviewsSection`, `fill="#f97316"`), bypassing the `--color-accent` CSS variable registered in `globals.css` and the `text-accent` Tailwind utility. If the accent color is ever changed in `globals.css`, these inline attribute values will not update — creating a visual mismatch. Hardcoded hex in SVG attributes is a common maintenance trap; the theme token exists precisely to prevent this.
**Fix:** Use `currentColor` as the stroke/fill value and apply `text-accent` to a wrapper, or apply the color via a CSS class:
```tsx
// Wrap the SVG in a span with the Tailwind utility
<span className="text-accent">
  <svg
    aria-hidden="true"
    focusable="false"
    width="32"
    height="32"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"   // inherits from text-accent
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    ...
  </svg>
</span>

// For fill-based icons (ReviewsSection stars):
<svg fill="currentColor" ...>
```
This also removes the Tailwind v4 inline-style `stroke="#f97316"` in `ReviewsSection` stars (line 43).

---

## Info

### IN-01: Service area city list rendered twice — `ServicesSection` card 6 and `ServiceAreaSection` are near-duplicate content

**File:** `components/ServicesSection.tsx:9-12` and `components/ServiceAreaSection.tsx` (entire file)
**Issue:** The city list is output on the page twice: once as the description of the "Service Area" card in `ServicesSection` (a comma-joined inline string), and again in the structured two-column `ServiceAreaSection` with LA/OC sub-headers. Both are server-rendered so there is no runtime cost, but search engines may see the identical city-name set appearing twice on the same URL, diluting the structural SEO signal. The `ServiceAreaSection` version is richer and should be the canonical location for this content.
**Fix:** Remove card 6 (`id: 'service-area'`) from the `services` array in `ServicesSection` and let `ServiceAreaSection` carry the city list exclusively. If a CTA from the services grid into the area section is desired, a simple anchor link (`href="#service-area"`) on a "View Service Area" card is sufficient without duplicating city names.

---

### IN-02: `StickyMobileCTABar` call-to-action `<a>` has no accessible label beyond visible text

**File:** `components/StickyMobileCTABar.tsx:11-13`
**Issue:** The anchor reads "Call Now — (424) 666-4148". The phone icon SVG correctly carries `aria-hidden="true"`, so screen readers hear "Call Now — (424) 666-4148 link", which is adequate. However, the `<a>` has no `aria-label` to convey the action context ("call Garage Guys") for users who navigate by links alone and see the text out of page context. This is a minor accessibility gap, not a hard failure.
**Fix:**
```tsx
<a
  href={`tel:${BUSINESS.phone}`}
  aria-label={`Call ${BUSINESS.name} now — ${BUSINESS.phoneDisplay}`}
  className="flex items-center justify-center gap-2 w-full bg-accent text-white text-base font-medium"
>
```

---

### IN-03: Hero form placeholder card has no visible user affordance

**File:** `components/HeroSection.tsx:52-61`
**Issue:** The Phase 2 form slot renders a card with "Get a Free Estimate" and "We call you back within 1 hour" text, but the card body is completely empty — no input field, no button, no CTA link. On mobile, this displays as dead space below the heading, which reduces conversion intent. A user who sees the card but finds no action to take may leave. A temporary "Call Now" `<a href="tel:...">` button inside the placeholder would maintain conversion pressure until the Phase 3 form ships.
**Fix:** Add a tel: link button inside the placeholder until `<LeadForm />` is installed in Phase 3:
```tsx
import { BUSINESS } from '@/lib/business'

{/* Phase 3 lead form slots in here — interim tel: CTA */}
<a
  href={`tel:${BUSINESS.phone}`}
  className="mt-4 flex items-center justify-center w-full rounded-md bg-accent text-white font-medium py-3 text-base"
>
  Call {BUSINESS.phoneDisplay}
</a>
```
This is a Phase 2 concern because the form card is rendered by `HeroSection`, a Phase 2 component.

---

_Reviewed: 2026-04-22T00:00:00Z_
_Reviewer: Claude (gsd-code-reviewer)_
_Depth: standard_
