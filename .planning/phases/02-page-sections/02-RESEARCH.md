# Phase 2: Page Sections - Research

**Researched:** 2026-04-22
**Domain:** Next.js 15 App Router · Tailwind CSS v4 · next/font/google · next/image · Server Components
**Confidence:** HIGH

---

<user_constraints>
## User Constraints (from CONTEXT.md)

### Locked Decisions

- **D-01:** Color palette: dark navy/charcoal base (`#0f172a`), bright orange accent (`#f97316`). High contrast, trade-service feel.
- **D-02:** Theme: dark background with light text. Orange used exclusively for CTA buttons, key trust numbers, and section accents.
- **D-03:** Typography: bold, heavy weight headings (Roboto Condensed 700); regular weight body text.
- **D-04:** Font: Roboto Condensed via `next/font/google` for headings, Roboto for body. Both loaded via next/font (no external Google Fonts request, satisfies PERF-03).
- **D-05:** Hero background: stock photo (`public/hero.jpg`). Sourced from Unsplash/Pexels free tier. Use `next/image` with `loading="eager"` and `fetchPriority="high"` (satisfies CTA-04).
- **D-06:** Hero layout: full-bleed background photo with dark overlay; H1 + subheading left; lead form placeholder right (desktop) / stacked (mobile).
- **D-07:** Hero H1: "Garage Door Repair in Los Angeles & Orange County"
- **D-08:** Trust bar: 12+ Years, 4.9 ★ (312 Google Reviews), Same-Day Service, 24/7 Emergency Calls.
- **D-09:** No license badge — trust built via reviews and years of experience instead.
- **D-10:** Three review excerpts in placeholder form (name, neighborhood, problem/outcome).
- **D-11:** 6 service cards, 2-column grid (desktop) / 1-column (mobile).
- **D-12:** Service area card lists city names from `BUSINESS.serviceCities.la` and `BUSINESS.serviceCities.oc` — server-rendered SEO signal.
- **D-13:** Sticky "Call Now" CTA bar on mobile. CSS-only, no JS. `position: sticky; bottom: 0`.
- **D-14:** All sections stack to single column at 375px; no horizontal scroll, no clipped text.

### Claude's Discretion

- Exact Tailwind v4 class names and color token values
- Icon library or SVG approach for service cards (inline SVG preferred — no extra dependency)
- Exact copy for service card descriptions
- Hero image filename and dimensions
- Review content (names, neighborhoods, outcomes — keep LA-authentic)
- Specific responsive breakpoints (mobile-first, Tailwind defaults)

### Deferred Ideas (OUT OF SCOPE)

- Real photos of team/trucks
- Before/after gallery
- Animated counters for trust numbers
- Video background for hero

</user_constraints>

---

<phase_requirements>
## Phase Requirements

| ID | Description | Research Support |
|----|-------------|------------------|
| CTA-01 | H1 contains "Garage Door Repair in Los Angeles & Orange County"; first heading on page | Server Component, plain JSX `<h1>` — no framework needed |
| CTA-02 | Sticky mobile CTA bar with full-width "Call Now" `tel:` link after hero scroll | `position: sticky; bottom: 0` CSS-only pattern — see Pitfall #1 for parent requirements |
| CTA-03 | Lead form positioned in/immediately below hero (above fold desktop) | Phase 2 renders static placeholder `<div>`; Phase 3 swaps in `LeadForm` |
| CTA-04 | Hero image via `next/image` with `loading="eager"` and `fetchPriority="high"` | Verified exact prop API in next@16.2.4 docs — `priority` deprecated, use `loading`+`fetchPriority` |
| SVC-01 | Residential repair service card | Inline SVG + Server Component card pattern |
| SVC-02 | New door installation service card | Inline SVG + Server Component card pattern |
| SVC-03 | Opener repair/install service card | Inline SVG + Server Component card pattern |
| SVC-04 | Commercial service card | Inline SVG + Server Component card pattern |
| SVC-05 | 24/7 emergency service card | Inline SVG + Server Component card pattern |
| SVC-06 | Service area with explicit LA/OC city names in server-rendered HTML | Import `BUSINESS.serviceCities` from `lib/business.ts`, render inline |
| TRUST-01 | Star rating + review count displayed | Static JSX, muted text + accent color trust bar pattern |
| TRUST-02 | Three customer review excerpts with name, neighborhood, outcome | Static JSX `ReviewsSection` component |
| TRUST-03 | Years in business badge in trust bar | Static JSX trust bar item |
| TRUST-04 | "Licensed & Insured" badge — NOTE: D-09 removes license number; trust bar shows reviews+years instead | Trust bar items from D-08 replace TRUST-04 license requirement |
| PERF-03 | Fonts via `next/font` — no external Google Fonts request | `Roboto` and `Roboto_Condensed` from `next/font/google`; both are variable fonts in Next.js 16.2.4 |
| PERF-04 | Fully mobile-responsive at 375px viewport | Tailwind v4 mobile-first responsive classes; single-column stacking |

</phase_requirements>

---

## Summary

Phase 2 builds all visible static sections of the landing page as pure Next.js Server Components — no `'use client'` anywhere in this phase. The implementation slots into the existing `app/page.tsx` (currently a 2-line placeholder) and `app/layout.tsx` (currently no fonts wired).

The work divides into four logical groups: (1) wiring fonts in `layout.tsx` and CSS tokens in `globals.css`, (2) building the hero section with `next/image`, (3) building the five secondary sections (TrustBar, ServicesSection, ReviewsSection, ServiceAreaSection, StickyMobileCTABar), and (4) assembling everything in `app/page.tsx`.

All six components are pure static markup — no hooks, no event handlers, no `useState`. The only external import that touches runtime behavior is `next/image`, which is a Server Component-compatible built-in. Font loading is wired once in `layout.tsx` and propagated via CSS variables. CSS custom properties declared in `globals.css` under `:root` are referenced in Tailwind v4 via the `(--token-name)` shorthand or `[var(--token-name)]` arbitrary syntax.

**Primary recommendation:** Build in order — globals.css tokens → layout.tsx fonts → HeroSection → secondary sections → page.tsx assembly. Each step is independently testable by `next dev` visual inspection.

---

## Architectural Responsibility Map

| Capability | Primary Tier | Secondary Tier | Rationale |
|------------|-------------|----------------|-----------|
| Page HTML structure | Frontend Server (SSR) | — | All components are Server Components; rendered at build/request time |
| Font loading | Frontend Server (SSR) | CDN/Static | `next/font/google` downloads fonts at build time; no runtime Google request |
| Image optimization | CDN/Static | Frontend Server | `next/image` generates srcset; Vercel CDN serves optimized variants |
| CSS tokens / design system | Browser/Client | — | CSS custom properties applied at paint time; no server logic |
| NAP data (phone, cities) | Frontend Server (SSR) | — | `lib/business.ts` imported at module level; values baked into HTML |
| Sticky mobile CTA | Browser/Client | — | Pure CSS `position: sticky` — no JS, no server logic |
| Service area city rendering | Frontend Server (SSR) | — | Array spread from `lib/business.ts` at render time — SEO signal in HTML |

---

## Standard Stack

### Core

| Library | Version | Purpose | Why Standard |
|---------|---------|---------|--------------|
| next | 16.2.4 | App Router, Server Components, `next/image`, `next/font` | Already installed [VERIFIED: package.json] |
| react | 19.2.4 | JSX rendering | Already installed [VERIFIED: package.json] |
| tailwindcss | 4.2.4 | Utility classes, responsive breakpoints, design tokens | Already installed [VERIFIED: package.json] |

### Supporting

| Library | Version | Purpose | When to Use |
|---------|---------|---------|-------------|
| `next/font/google` | (bundled with next@16.2.4) | Font loading without external network request | Load `Roboto` and `Roboto_Condensed` in `layout.tsx` |
| `next/image` | (bundled) | Automatic image optimization, srcset generation | Hero background image — CTA-04 |

### Alternatives Considered

| Instead of | Could Use | Tradeoff |
|------------|-----------|----------|
| `next/font/google` | Self-host WOFF2 manually | More work, no benefit — `next/font` handles WOFF2 download at build time automatically |
| `next/image` with `fill` | CSS `background-image` | `background-image` bypasses image optimization and CLS protection; `next/image` is required |
| Inline SVG icons | Icon library (heroicons, lucide) | Inline SVG has zero runtime cost and zero dependency; correct for this phase |

**Installation:** No new installs required — all dependencies are already in `package.json`.

---

## Architecture Patterns

### System Architecture Diagram

```
Request
  │
  ▼
app/layout.tsx (Server Component)
  ├── loads Roboto + Roboto_Condensed via next/font/google
  ├── applies font CSS variables to <html> className
  └── renders children
        │
        ▼
app/page.tsx (Server Component — NEVER 'use client')
  ├── imports lib/business.ts (NAP data, city arrays)
  ├── renders JSON-LD <script> (already exists from Phase 1)
  └── renders <main>
        ├── <HeroSection />
        │     ├── next/image (fill, loading="eager", fetchPriority="high")
        │     ├── dark gradient overlay (CSS)
        │     ├── <h1> "Garage Door Repair in LA & OC"
        │     └── form placeholder <div> (Phase 3 swaps for LeadForm)
        ├── <TrustBar />          — 4 stat items, accent color numbers
        ├── <ServicesSection />   — 6 cards with inline SVG icons
        ├── <ReviewsSection />    — 3 review cards with star SVGs
        ├── <ServiceAreaSection /> — LA/OC city lists from lib/business.ts
        └── <StickyMobileCTABar /> — hidden md:hidden, position:sticky bottom:0
              └── <a href="tel:+14246664148"> (from BUSINESS.phone)

CSS Pipeline:
app/globals.css
  ├── @import "tailwindcss"    (Tailwind v4 entry — NOT @tailwind directives)
  ├── :root { --color-base, --color-surface, --color-accent, ... }
  └── @theme { --font-body: var(--font-roboto); --font-heading: var(--font-roboto-condensed) }
```

### Recommended Project Structure

```
app/
  layout.tsx         — add Roboto + Roboto_Condensed font loading
  globals.css        — add :root CSS tokens + @theme font mapping
  page.tsx           — assemble all section components
components/
  HeroSection.tsx
  TrustBar.tsx
  ServicesSection.tsx
  ReviewsSection.tsx
  ServiceAreaSection.tsx
  StickyMobileCTABar.tsx
public/
  hero.jpg           — 1920×1080 garage door technician photo
lib/
  business.ts        — (exists) NAP data source of truth
```

### Pattern 1: Tailwind v4 CSS Token Declaration

**What:** CSS custom properties declared in `:root` and registered with Tailwind's `@theme` directive to auto-generate utility classes.

**When to use:** Any project-specific color, font, or design token that must be available as a Tailwind utility.

**Two-layer approach used in this project:**

Layer 1 — `:root` raw values (accessible anywhere via `var(--token)`):
```css
/* app/globals.css */
/* Source: tailwindcss.com/docs/theme [VERIFIED] */
:root {
  --color-base: #0f172a;
  --color-surface: #1e293b;
  --color-accent: #f97316;
  --color-destructive: #ef4444;
  --color-text-primary: #f8fafc;
  --color-text-muted: #94a3b8;
}
```

Layer 2 — `@theme` registration (generates `bg-base`, `text-accent`, etc. as Tailwind utilities):
```css
/* app/globals.css */
@theme {
  --color-base: #0f172a;
  --color-surface: #1e293b;
  --color-accent: #f97316;
  --color-text-primary: #f8fafc;
  --color-text-muted: #94a3b8;
}
```

**Using tokens in JSX className strings:**

Option A — Tailwind-generated utility (requires `@theme` registration):
```tsx
<div className="bg-base text-text-primary">...</div>
```

Option B — Arbitrary value with CSS variable (always works, even without `@theme`):
```tsx
<div className="bg-[var(--color-base)] text-[var(--color-text-primary)]">...</div>
```

Option C — Tailwind v4 shorthand (equivalent to Option B, cleaner):
```tsx
<div className="bg-(--color-base) text-(--color-text-primary)">...</div>
```

**Recommendation:** Use `@theme` registration plus generated utilities (`bg-base`, `text-accent`). This keeps classNames concise and gives autocomplete support.

### Pattern 2: next/font/google — Two Fonts via CSS Variables

**What:** Load two Google Fonts at build time, expose as CSS variables, wire into `@theme`.

**Source:** [VERIFIED: Next.js docs via Context7]

```tsx
// app/layout.tsx
import { Roboto, Roboto_Condensed } from 'next/font/google'

// Both are variable fonts in Next.js 16.2.4 — no explicit weight needed
// [VERIFIED: font-data.json in node_modules — both have "variable" in weights array]
const roboto = Roboto({
  subsets: ['latin'],
  variable: '--font-roboto',
  display: 'swap',
})

const robotoCondensed = Roboto_Condensed({
  subsets: ['latin'],
  variable: '--font-roboto-condensed',
  display: 'swap',
})

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${roboto.variable} ${robotoCondensed.variable}`}>
      <body>{children}</body>
    </html>
  )
}
```

```css
/* app/globals.css — wire fonts into @theme for Tailwind utility generation */
@theme {
  --font-body: var(--font-roboto);
  --font-heading: var(--font-roboto-condensed);
}

/* Apply globally */
body {
  font-family: var(--font-body);
}

h1, h2, h3 {
  font-family: var(--font-heading);
}
```

**Key:** Font CSS variables (`--font-roboto`, `--font-roboto-condensed`) are injected on the `<html>` element at render time by Next.js. They work in any descendant CSS or className.

### Pattern 3: next/image as Hero Background

**What:** Use `fill` prop to expand image to container size; container handles positioning and overlay.

**Source:** [VERIFIED: Next.js docs at nextjs.org/docs/app/api-reference/components/image]

**Critical rules for the hero:**
- Parent container MUST have `position: relative` (or `absolute`/`fixed`)
- Use `object-fit: cover` to fill without distortion
- `fetchPriority="high"` signals the browser to fetch this image early
- `loading="eager"` disables lazy loading for above-fold images
- Do NOT combine `preload={true}` with `fetchPriority="high"` — docs explicitly warn against this combination

```tsx
// components/HeroSection.tsx
import Image from 'next/image'

export default function HeroSection() {
  return (
    <section className="relative min-h-svh lg:min-h-[560px]">
      {/* Background image layer */}
      <Image
        src="/hero.jpg"
        alt="Garage door technician performing a repair on a residential garage door"
        fill
        className="object-cover"
        loading="eager"
        fetchPriority="high"
        sizes="100vw"
        quality={85}
      />
      {/* Dark gradient overlay — left darker for text, right semi-transparent */}
      <div
        className="absolute inset-0"
        style={{ background: 'linear-gradient(to right, rgba(15,23,42,0.90) 0%, rgba(15,23,42,0.60) 100%)' }}
        aria-hidden="true"
      />
      {/* Content layer */}
      <div className="relative z-10 max-w-screen-xl mx-auto px-4 lg:px-8 py-16 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
          {/* Left: heading */}
          <div>
            <h1 className="font-heading text-[28px] lg:text-[40px] font-bold leading-[1.1] text-[--color-text-primary]">
              Garage Door Repair in Los Angeles &amp; Orange County
            </h1>
            {/* ... subheading */}
          </div>
          {/* Right: form placeholder */}
          <div className="bg-(--color-surface) border border-[#334155] rounded-lg p-6">
            <p className="font-heading text-xl font-bold text-(--color-text-primary)">Get a Free Estimate</p>
            <p className="text-sm text-(--color-text-muted)">We call you back within 1 hour</p>
          </div>
        </div>
      </div>
    </section>
  )
}
```

### Pattern 4: Inline SVG Icons in TSX

**What:** Decorative icons embedded directly in JSX without external library.

**Source:** [VERIFIED: WCAG / WAI-ARIA — decorative SVG pattern; Accessibility Constraints in 02-UI-SPEC.md]

```tsx
// Wrench icon example — decorative, aria-hidden
<svg
  aria-hidden="true"
  focusable="false"
  width="32"
  height="32"
  viewBox="0 0 24 24"
  fill="none"
  stroke="#f97316"
  strokeWidth="2"
  strokeLinecap="round"
  strokeLinejoin="round"
>
  <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />
</svg>
```

Rules: `aria-hidden="true"` on all decorative icons (the card title provides context). `focusable="false"` prevents IE11 SVG focus quirk. No `role="img"` needed for decorative SVGs.

### Pattern 5: Sticky Mobile CTA Bar — Critical Implementation Detail

**What:** Full-width phone CTA that "sticks" to the bottom of the viewport on mobile after scrolling past the hero.

**Source:** [VERIFIED: MDN CSS position spec — position:sticky constraints]

**The `position: sticky; bottom: 0` pattern works AS INTENDED for this use case:**

The UI-SPEC design places `StickyMobileCTABar` as a direct child inside `<main>` or `<body>` — at the bottom of the page document. This is correct. With `position: sticky; bottom: 0`, the bar:
1. Flows normally in the document (at the bottom of the page)
2. Becomes sticky to the viewport bottom once the user scrolls far enough that the bar would otherwise leave the bottom of the viewport

**Result:** The bar is NOT visible until the user has scrolled near the bottom of the page. This is the intended behavior — it appears after the hero.

**Critical constraint:** The parent of the sticky element must NOT have `overflow: hidden` or `overflow: clip`. The `<body>` and `<main>` tags in this project use default overflow, so this works correctly.

**Do NOT use `position: fixed`** for this bar — fixed removes the element from document flow and overlaps content on all viewports including desktop.

```tsx
// components/StickyMobileCTABar.tsx
import { BUSINESS } from '@/lib/business'

export default function StickyMobileCTABar() {
  return (
    <div className="sticky bottom-0 md:hidden bg-(--color-surface) border-t border-[#334155] h-14 flex items-stretch">
      <a
        href={`tel:${BUSINESS.phone}`}
        className="flex items-center justify-center gap-2 w-full bg-(--color-accent) text-white text-base font-medium"
      >
        {/* Phone icon inline SVG */}
        <svg aria-hidden="true" focusable="false" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 13.5 19.79 19.79 0 0 1 1.62 4.87 2 2 0 0 1 3.6 2.69h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L7.91 10a16 16 0 0 0 6.12 6.12l.94-.94a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 17.29z" />
        </svg>
        Call Now — {BUSINESS.phoneDisplay}
      </a>
    </div>
  )
}
```

### Anti-Patterns to Avoid

- **`'use client'` in any Phase 2 component:** Zero interactivity required — no hooks, no event handlers. All 6 components + page.tsx are pure Server Components. `LeadForm.tsx` is the ONLY future client boundary (Phase 3).
- **Hardcoded phone numbers, company name, or city names:** Always import from `lib/business.ts`. Never use literals.
- **Using `priority` prop on `next/image`:** Deprecated in Next.js 16 — replaced by `preload`. Use `loading="eager"` + `fetchPriority="high"` instead.
- **Combining `preload={true}` with `fetchPriority="high"`:** Docs explicitly state these are mutually exclusive — use one or the other, not both.
- **`@tailwind base/components/utilities` directives:** Tailwind v4 uses `@import "tailwindcss"` only. The v3 directives will cause a parse error or be silently ignored.
- **Using `position: fixed` for the sticky bar:** Breaks the `md:hidden` pattern — a fixed element still occupies no space but renders on top of all content including desktop viewports if the `hidden` class fails.
- **`prefers-color-scheme` dark mode block in globals.css:** Must be removed — this site is always dark (no system theme switching per UI-SPEC).
- **Declaring color tokens only in `:root` without `@theme`:** Without `@theme` registration, Tailwind won't generate `bg-base`, `text-accent`, etc. utilities. Use `@theme` for all design tokens that should be accessible as class names.

---

## Don't Hand-Roll

| Problem | Don't Build | Use Instead | Why |
|---------|-------------|-------------|-----|
| Image optimization / srcset | Manual `<img srcset>` | `next/image` | Automatic WebP/AVIF conversion, responsive sizes, CLS prevention |
| Font loading without layout shift | Manual `<link rel="preload">` + CSS | `next/font/google` | Build-time download, `font-display: swap` automatic, zero runtime network request |
| Responsive image srcset for hero | Manual breakpoint images | `next/image` `sizes` prop | Pass `sizes="100vw"` and next/image generates the full srcset |

**Key insight:** `next/image` and `next/font` are the entire performance optimization story for this phase. Both are already available in the installed Next.js version.

---

## Common Pitfalls

### Pitfall 1: Sticky Bar Invisible Until Bottom of Page

**What goes wrong:** The sticky bar doesn't appear until the user is almost at the very bottom of the page, rather than appearing immediately after the hero.

**Why it happens:** `position: sticky; bottom: 0` sticks the element to the bottom of the viewport only when it would otherwise scroll out of view. If the sticky bar is at the bottom of the page, it only "sticks" when the page content has almost been fully scrolled.

**The design intent (D-13) says:** "appears after scrolling past the hero." This is slightly ambiguous — two valid interpretations:

1. **Always visible after hero scrolls out** → use `position: fixed` (JavaScript-free but overlaps content)
2. **Naturally visible at bottom of page** → use `position: sticky; bottom: 0` (pure CSS, no overlap)

**The UI-SPEC calls for `position: sticky`** which produces behavior (2). The bar appears when the user has scrolled deep enough that it would otherwise go off-screen. For a long landing page this means it appears near the bottom.

**How to avoid confusion:** Accept that `sticky` + `bottom: 0` produces the described behavior. If the product requirement is "always visible after hero," that requires either JS scroll detection or `position: fixed` with padding compensation.

**Warning signs:** Testing on short viewports where the page barely scrolls — the bar may never appear.

### Pitfall 2: Parent `overflow: hidden` Breaks Sticky

**What goes wrong:** `position: sticky` silently stops working — element scrolls off screen as if it were `position: relative`.

**Why it happens:** `overflow: hidden` on any ancestor creates a scroll container, and sticky elements are scoped to their scroll container. If the scroll container is not the viewport, sticky behaves unexpectedly.

**How to avoid:** Do not add `overflow: hidden` to `<html>`, `<body>`, `<main>`, or any ancestor of `StickyMobileCTABar`. The existing `app/layout.tsx` body tag has no overflow set — keep it that way.

### Pitfall 3: Hero Image CLS from Missing Dimensions

**What goes wrong:** Page layout shifts when the hero image loads, failing PERF-02 (CLS < 0.1).

**Why it happens:** When using `fill`, `next/image` requires the parent container to have explicit dimensions (height), otherwise the container collapses to 0 until the image loads.

**How to avoid:** Set explicit height on the hero section container via Tailwind: `min-h-svh` (mobile) or `min-h-[560px]` (desktop). This reserves space before the image loads.

### Pitfall 4: Font Variable Not Applied to `<html>`

**What goes wrong:** Font CSS variables (`--font-roboto`, `--font-roboto-condensed`) are loaded but font never changes from the browser default — everything shows in Arial/sans-serif.

**Why it happens:** `next/font` injects the CSS variable onto whatever element receives the `.variable` className. If the className is not applied to `<html>`, the variable is scoped to a subtree that doesn't include the `<body>`.

**How to avoid:** Apply both font variables to the `<html>` element in `layout.tsx`:
```tsx
<html lang="en" className={`${roboto.variable} ${robotoCondensed.variable}`}>
```

### Pitfall 5: `@theme` vs `:root` — Token Accessibility

**What goes wrong:** Color tokens declared in `:root` work fine as `var(--color-base)` in CSS but are not available as Tailwind utility classes (`bg-base` throws a warning or does nothing).

**Why it happens:** `:root` makes CSS variables available to CSS but does not register them with Tailwind's utility generation system. Only `@theme` registrations become utilities.

**How to avoid:** Declare tokens in BOTH `:root` (for raw CSS use with `var()`) AND `@theme` (for Tailwind utility generation). The UI-SPEC specifies `:root` — add the matching `@theme` block as well.

### Pitfall 6: `next/image` `fill` Requires `position: relative` on Parent

**What goes wrong:** Hero image fills the entire page or is invisible.

**Why it happens:** With `fill`, the `<img>` has `position: absolute`. Without `position: relative` on the parent, it positions relative to the nearest positioned ancestor (possibly `<body>`), escaping the hero container.

**How to avoid:** Always add `relative` to the hero `<section>` wrapper: `<section className="relative ...">`.

---

## Code Examples

Verified patterns from official sources:

### globals.css — Complete v4 Setup

```css
/* Source: tailwindcss.com/docs/theme + tailwindcss.com/docs/functions-and-directives [VERIFIED] */
@import "tailwindcss";

/* Raw CSS variables — usable anywhere via var() */
:root {
  --color-base: #0f172a;
  --color-surface: #1e293b;
  --color-accent: #f97316;
  --color-destructive: #ef4444;
  --color-text-primary: #f8fafc;
  --color-text-muted: #94a3b8;
}

/* @theme registration — generates bg-base, text-accent, etc. as Tailwind utilities */
@theme {
  --color-base: #0f172a;
  --color-surface: #1e293b;
  --color-accent: #f97316;
  --color-text-primary: #f8fafc;
  --color-text-muted: #94a3b8;
  /* Font families wired to next/font CSS variables */
  --font-body: var(--font-roboto);
  --font-heading: var(--font-roboto-condensed);
}

/* Remove prefers-color-scheme dark block — always dark theme */
body {
  background-color: var(--color-base);
  color: var(--color-text-primary);
  font-family: var(--font-body);
}

h1, h2, h3 {
  font-family: var(--font-heading);
}
```

### layout.tsx — Font Loading

```tsx
/* Source: Next.js docs [VERIFIED via Context7] */
import type { Metadata } from 'next'
import { Roboto, Roboto_Condensed } from 'next/font/google'
import './globals.css'

const roboto = Roboto({
  subsets: ['latin'],
  variable: '--font-roboto',
  display: 'swap',
})

const robotoCondensed = Roboto_Condensed({
  subsets: ['latin'],
  variable: '--font-roboto-condensed',
  display: 'swap',
})

// ... existing metadata export unchanged ...

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${roboto.variable} ${robotoCondensed.variable}`}>
      <body>{children}</body>
    </html>
  )
}
```

### next/image Hero — Correct Props for Next.js 16

```tsx
/* Source: nextjs.org/docs/app/api-reference/components/image [VERIFIED] */
import Image from 'next/image'

// CORRECT in Next.js 16:
<Image
  src="/hero.jpg"
  alt="Garage door technician performing a spring repair"
  fill
  className="object-cover"
  loading="eager"
  fetchPriority="high"
  sizes="100vw"
  quality={85}
/>

// WRONG in Next.js 16 — priority prop is DEPRECATED:
// <Image src="..." priority />   ← deprecated, use preload instead
// <Image src="..." preload fetchPriority="high" />   ← forbidden combination
```

### Service Card Component Pattern

```tsx
/* Server Component — no 'use client' */
interface ServiceCardProps {
  title: string
  description: string
  icon: React.ReactNode
}

function ServiceCard({ title, description, icon }: ServiceCardProps) {
  return (
    <div className="bg-surface p-6 rounded-lg border border-transparent hover:border-t-2 hover:border-accent transition-colors duration-150">
      <div className="mb-4">{icon}</div>
      <h3 className="font-heading text-2xl font-bold text-text-primary mb-2">{title}</h3>
      <p className="text-base text-text-muted">{description}</p>
    </div>
  )
}
```

### Five-Star SVG Row

```tsx
/* Decorative stars — aria-hidden on container */
function StarRating() {
  return (
    <div aria-hidden="true" className="flex gap-1 mb-3">
      {[1,2,3,4,5].map((i) => (
        <svg key={i} width="16" height="16" viewBox="0 0 24 24" fill="#f97316" aria-hidden="true" focusable="false">
          <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
        </svg>
      ))}
    </div>
  )
}
```

---

## State of the Art

| Old Approach | Current Approach | When Changed | Impact |
|--------------|------------------|--------------|--------|
| `@tailwind base/components/utilities` | `@import "tailwindcss"` | Tailwind v4 | v3 directives cause parse errors in v4 |
| `priority` prop on `next/image` | `preload` prop (or `loading="eager"` + `fetchPriority="high"`) | Next.js 16 | `priority` deprecated; use new API |
| Manual font CSS + `<link preload>` | `next/font/google` variable font | Next.js 13+ | Zero runtime Google Fonts request |
| JS-based sticky/fixed nav | `position: sticky; bottom: 0` | CSS3 (broad support ~2018) | No JavaScript required for this pattern |

**Deprecated/outdated:**
- `priority` prop on `next/image`: deprecated in Next.js 16.0 in favor of explicit `preload` boolean. Do not use.
- `@tailwind` directives in CSS: removed in Tailwind v4. Only `@import "tailwindcss"` is correct.

---

## Open Questions (RESOLVED)

1. **Hero stock photo sourcing**
   - What we know: Must be sourced from Unsplash/Pexels free tier (D-05); landscape orientation; technician in work gear; good for dark overlay treatment
   - What's unclear: Execution agent needs to download and place `public/hero.jpg` — this is a manual step or requires the agent to identify a specific image URL
   - Recommendation: Planner should include an explicit task for downloading the hero image with a specific Unsplash URL. Suggested search: `https://unsplash.com/s/photos/garage-door-repair?orientation=landscape`. Example IDs that frequently appear in garage door searches: any landscape image of a technician with visible tools. Alternatively, use a solid dark gradient placeholder that is visually complete enough to validate layout, with a note to swap the real photo before launch.
   - **RESOLVED:** Plan 02-02 Task 1 provides a specific Unsplash URL (`https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1920&q=85&fm=jpg`) with a fallback URL and curl download instructions.

2. **Hover border-top on service cards**
   - What we know: UI-SPEC specifies `hover:border-t-2 hover:border-orange-500 transition-colors duration-150`
   - What's unclear: In Tailwind v4, `border-t-2` in a hover state may cause layout shift (adds 2px border that wasn't there before). Using `border-t-2 border-t-transparent` at rest + `hover:border-t-accent` avoids reflow.
   - Recommendation: Planner should specify the CLS-safe pattern: always have `border-t-2` on the card, transparent at rest, accent on hover.
   - **RESOLVED:** Plan 02-03 Task 2 specifies `border-t-2 border-t-transparent hover:border-t-accent transition-colors duration-150` on all service cards — the CLS-safe always-on transparent border pattern.

3. **`min-h-svh` browser support**
   - What we know: UI-SPEC specifies `min-h-svh` for hero section mobile height (small viewport unit)
   - What's unclear: `svh` (Small Viewport Height) has ~94% browser support as of 2024; older Android browsers may not support it
   - Recommendation: Use `min-h-svh` with a fallback: Tailwind v4 `min-h-screen` as baseline and `min-h-svh` as override. Or just use `min-h-screen` which has universal support — the difference is minor.
   - **RESOLVED:** Plan 02-02 Task 2 uses `min-h-screen` (universal support) instead of `min-h-svh` — avoids the 6% unsupported browser edge case with no meaningful visual difference.

---

## Environment Availability

| Dependency | Required By | Available | Version | Fallback |
|------------|------------|-----------|---------|----------|
| Node.js | Next.js dev server | ✓ | (system node) | — |
| next@16.2.4 | All components | ✓ | 16.2.4 | — |
| tailwindcss@4.2.4 | CSS utilities | ✓ | 4.2.4 | — |
| `next/font/google` | PERF-03 | ✓ | bundled with next | — |
| `next/image` | CTA-04 | ✓ | bundled with next | — |
| `public/hero.jpg` | HeroSection | ✗ | — | Use placeholder gradient until photo sourced |

**Missing dependencies with fallback:**
- `public/hero.jpg` — Not yet present. HeroSection can render with a solid dark gradient background if the file is absent during development. The `next/image` component requires the file to exist at build time. Planner must include a task to source and place this file.

---

## Assumptions Log

| # | Claim | Section | Risk if Wrong |
|---|-------|---------|---------------|
| A1 | `Roboto` and `Roboto_Condensed` are both variable fonts in the installed next@16.2.4 font data, requiring no explicit `weight` parameter | Standard Stack / Pattern 2 | If wrong: build error "weight is required for non-variable fonts" — fix by adding `weight: ['400', '700']` |
| A2 | The `position: sticky; bottom: 0` behavior matches D-13's intent ("appears after hero scroll") — the bar appears near the bottom of the page when scrolled there, not immediately after the hero leaves the viewport | Pattern 5 / Pitfall 1 | If wrong: requires `position: fixed` with top-padding compensation, which adds layout complexity |
| A3 | Tailwind v4 `@theme` auto-generates `bg-surface`, `text-accent` etc. from `--color-surface`, `--color-accent` entries without needing to strip the `color-` prefix | Pattern 1 / Code Examples | If wrong: must use arbitrary syntax `bg-(--color-surface)` everywhere — changes all className examples but is a safe fallback |

---

## Security Domain

This phase has no security surface. All components are:
- Static Server Components (no user input, no form processing)
- No API calls, no authentication, no secrets
- No client-side JavaScript

Security enforcement applies in Phase 3 (form submission, email, Telegram, GA4 tracking).

---

## Sources

### Primary (HIGH confidence)
- `next@16.2.4` installed in `package.json` — confirmed via direct file read [VERIFIED: /Users/db/Desktop/apps/Const/package.json]
- `tailwindcss@4.2.4` installed — confirmed via `npm view tailwindcss version` [VERIFIED: npm registry]
- Next.js docs (nextjs.org/docs/app/api-reference/components/image, v16.2.4) — `fill`, `loading`, `fetchPriority`, `priority` (deprecated) props [VERIFIED: WebFetch]
- Next.js docs via Context7 (`/vercel/next.js`) — multiple font loading, CSS variable pattern [VERIFIED: Context7]
- Tailwind CSS docs (tailwindcss.com/docs/theme) — `@theme` directive, `--color-*` namespace, utility generation [VERIFIED: WebFetch]
- Tailwind CSS docs (tailwindcss.com/docs/functions-and-directives) — `@theme` vs `@layer`, `@import "tailwindcss"` [VERIFIED: WebFetch]
- Tailwind CSS docs (tailwindcss.com/docs/adding-custom-styles) — `bg-(--token)` shorthand syntax [VERIFIED: WebFetch]
- `font-data.json` in `node_modules/next` — `Roboto` and `Roboto_Condensed` both have "variable" weight [VERIFIED: direct file read]
- MDN CSS position spec (via WebFetch) — `position: sticky` parent constraints [VERIFIED: WebFetch]
- `lib/business.ts` — exact phone, phoneDisplay, serviceCities shape [VERIFIED: direct file read]
- `app/globals.css`, `app/layout.tsx`, `app/page.tsx` — current Phase 1 state [VERIFIED: direct file reads]

### Secondary (MEDIUM confidence)
- Next.js Server Components behavior (no client boundary needed for static markup) [VERIFIED: official Next.js docs via WebFetch]

---

## Metadata

**Confidence breakdown:**
- Standard stack: HIGH — all packages verified in package.json and npm registry
- Architecture: HIGH — confirmed against Next.js 16.2.4 official docs
- API specifics (next/image, next/font): HIGH — verified in official docs at correct version
- Tailwind v4 `@theme` pattern: HIGH — verified in tailwindcss.com official docs
- Pitfalls: MEDIUM-HIGH — most based on verified API docs; sticky positioning behavior is observed behavior verified against MDN spec

**Research date:** 2026-04-22
**Valid until:** 2026-07-22 (Next.js and Tailwind both stable; 90-day validity)
