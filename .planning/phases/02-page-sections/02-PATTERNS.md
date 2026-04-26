# Phase 2: Page Sections — Pattern Map

**Mapped:** 2026-04-22
**Files analyzed:** 9 (6 new components + 3 modified files)
**Analogs found:** 9 / 9 (all from existing Phase 1 codebase; no components directory exists yet)

---

## File Classification

| New/Modified File | Role | Data Flow | Closest Analog | Match Quality |
|-------------------|------|-----------|----------------|---------------|
| `app/layout.tsx` | layout | request-response | `app/layout.tsx` (self — modify) | exact |
| `app/globals.css` | config | — | `app/globals.css` (self — modify) | exact |
| `app/page.tsx` | page/assembly | request-response | `app/page.tsx` (self — modify) | exact |
| `components/HeroSection.tsx` | component | request-response | `app/page.tsx` (Server Component + next/image pattern) | role-match |
| `components/TrustBar.tsx` | component | request-response | `app/page.tsx` (static Server Component render) | role-match |
| `components/ServicesSection.tsx` | component | request-response | `app/page.tsx` (static Server Component render) | role-match |
| `components/ReviewsSection.tsx` | component | request-response | `app/page.tsx` (static Server Component render) | role-match |
| `components/ServiceAreaSection.tsx` | component | request-response | `app/page.tsx` + `lib/business.ts` (Server Component + array spread) | role-match |
| `components/StickyMobileCTABar.tsx` | component | request-response | `app/page.tsx` (tel: link pattern from BUSINESS import) | role-match |
| `public/hero.jpg` | static asset | file-I/O | `public/og-image.png` (static public asset placement) | partial |

---

## Pattern Assignments

### `app/layout.tsx` (layout, request-response)

**Analog:** `app/layout.tsx` (self — Phase 1 state, lines 1-42)

**Current state** (lines 1-42):
```tsx
import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  metadataBase: new URL('https://garageguys.repair'),
  title: {
    template: '%s | Garage Guys',
    default: 'Garage Guys — Garage Door Repair LA & Orange County',
  },
  // ... (full metadata block — preserve unchanged)
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
```

**What to add — font import pattern** (from RESEARCH.md Pattern 2, verified):
```tsx
import { Roboto, Roboto_Condensed } from 'next/font/google'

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
```

**What to change — html element className** (wire font variables):
```tsx
// BEFORE (line 38):
<html lang="en">

// AFTER:
<html lang="en" className={`${roboto.variable} ${robotoCondensed.variable}`}>
```

**Critical constraint:** `metadata` export stays at module scope, unchanged. Only the font imports and `<html>` className change.

---

### `app/globals.css` (config)

**Analog:** `app/globals.css` (self — Phase 1 state, lines 1-24)

**Current state** (lines 1-24):
```css
@import "tailwindcss";

:root {
  --background: #ffffff;
  --foreground: #171717;
}

@theme inline {
  --color-background: var(--background);
  --color-foreground: var(--foreground);
}

@media (prefers-color-scheme: dark) {
  :root {
    --background: #0a0a0a;
    --foreground: #ededed;
  }
}

body {
  background: var(--background);
  color: var(--foreground);
  font-family: Arial, Helvetica, sans-serif;
}
```

**What to replace — full file replacement** (keep only `@import`, replace everything else):

```css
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
/* NOTE: Tailwind v4 @theme (NOT @theme inline) generates utilities from these tokens */
@theme {
  --color-base: #0f172a;
  --color-surface: #1e293b;
  --color-accent: #f97316;
  --color-text-primary: #f8fafc;
  --color-text-muted: #94a3b8;
  /* Font families wired to next/font CSS variables injected on <html> */
  --font-body: var(--font-roboto);
  --font-heading: var(--font-roboto-condensed);
}

/* Always-dark theme — remove prefers-color-scheme block entirely */
body {
  background-color: var(--color-base);
  color: var(--color-text-primary);
  font-family: var(--font-body);
}

h1, h2, h3 {
  font-family: var(--font-heading);
}
```

**Key removal:** Delete the `@media (prefers-color-scheme: dark)` block — this site is always dark (UI-SPEC directive).

**Key pattern:** `@theme` (not `@theme inline`) auto-generates utility classes: `bg-base`, `bg-surface`, `bg-accent`, `text-text-primary`, `text-text-muted`, `text-accent`, `font-body`, `font-heading`.

---

### `app/page.tsx` (page/assembly, request-response)

**Analog:** `app/page.tsx` (self — Phase 1 state, lines 1-62)

**Established patterns to preserve** (lines 1-42):
```tsx
import type { Metadata } from 'next'
import { BUSINESS, ALL_SERVICE_CITIES } from '@/lib/business'

export const metadata: Metadata = {
  title: 'Garage Door Repair in Los Angeles & Orange County',
}

const jsonLd = { /* ... preserve exactly as-is ... */ }

export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c'),
        }}
      />
      <main>
        {/* sections go here */}
      </main>
    </>
  )
}
```

**What to add — section assembly inside `<main>`:**
```tsx
import HeroSection from '@/components/HeroSection'
import TrustBar from '@/components/TrustBar'
import ServicesSection from '@/components/ServicesSection'
import ReviewsSection from '@/components/ReviewsSection'
import ServiceAreaSection from '@/components/ServiceAreaSection'
import StickyMobileCTABar from '@/components/StickyMobileCTABar'

// Inside Page() return, replace <main> contents:
<main>
  <HeroSection />
  <TrustBar />
  <ServicesSection />
  <ReviewsSection />
  <ServiceAreaSection />
  <StickyMobileCTABar />
</main>
```

**Critical constraint:** NO `'use client'` — this is a hard rule from CLAUDE.md. The JSON-LD `<script>` block must be preserved. `ALL_SERVICE_CITIES` import may be removed from page.tsx (components import directly from lib/business.ts).

---

### `components/HeroSection.tsx` (component, request-response)

**Analog:** `app/page.tsx` (Server Component structure + BUSINESS import pattern, lines 1-3, 44-62)

**Import pattern** (copy from page.tsx, adapt):
```tsx
import Image from 'next/image'
import { BUSINESS } from '@/lib/business'
```

**No `'use client'`** — Server Component. No default export with hooks.

**Core structure pattern** (from RESEARCH.md Pattern 3, verified against Next.js 16.2.4 docs):
```tsx
export default function HeroSection() {
  return (
    <section className="relative min-h-screen lg:min-h-[560px]">
      {/* Layer 1: background image — fill requires position:relative on parent */}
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
      {/* Layer 2: gradient overlay — aria-hidden, decorative */}
      <div
        className="absolute inset-0"
        style={{ background: 'linear-gradient(to right, rgba(15,23,42,0.90) 0%, rgba(15,23,42,0.60) 100%)' }}
        aria-hidden="true"
      />
      {/* Layer 3: content — relative z-10 to sit above image and overlay */}
      <div className="relative z-10 max-w-screen-xl mx-auto px-4 lg:px-8 py-16 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
          {/* Left column */}
          <div>
            <h1 className="font-heading text-[28px] lg:text-[40px] font-bold leading-[1.1] text-text-primary">
              Garage Door Repair in Los Angeles &amp; Orange County
            </h1>
            <p className="mt-4 text-base text-text-primary">
              Same-day service · Licensed &amp; Insured · 4.9 ★ Google Rating
            </p>
          </div>
          {/* Right column: Phase 2 form placeholder */}
          <div className="bg-surface border border-[#334155] rounded-lg p-6">
            <p className="font-heading text-xl font-bold text-text-primary">Get a Free Estimate</p>
            <p className="text-sm text-text-muted mt-1">We call you back within 1 hour</p>
          </div>
        </div>
      </div>
    </section>
  )
}
```

**Anti-pattern:** Do NOT use `priority` prop on `<Image>` — deprecated in Next.js 16. Use `loading="eager"` + `fetchPriority="high"`.

**CLS prevention:** `min-h-screen` (or `min-h-[560px]` on desktop) on the section reserves height before image loads.

---

### `components/TrustBar.tsx` (component, request-response)

**Analog:** `app/page.tsx` (static Server Component, no imports beyond types)

**No imports needed** — all values are static literals per CONTEXT.md D-08.

**Core pattern:**
```tsx
export default function TrustBar() {
  const items = [
    { stat: '12+', label: 'Years In Business' },
    { stat: '4.9 ★', label: '(312 Google Reviews)' },
    { stat: 'Same-Day', label: 'Service Available' },
    { stat: '24/7', label: 'Emergency Calls' },
  ]

  return (
    <div className="bg-surface py-6">
      <div className="max-w-screen-xl mx-auto px-4 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {items.map((item) => (
            <div key={item.stat} className="flex flex-col items-center text-center">
              <span className="text-accent text-2xl font-bold font-heading">{item.stat}</span>
              <span className="text-text-muted text-sm mt-1">{item.label}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
```

**Token usage:** `bg-surface`, `text-accent`, `text-text-muted`, `font-heading` — all generated by `@theme` in globals.css.

---

### `components/ServicesSection.tsx` (component, request-response)

**Analog:** `app/page.tsx` (static Server Component structure) + `lib/business.ts` (BUSINESS import for SVC-06 city list)

**Import pattern:**
```tsx
import { BUSINESS } from '@/lib/business'
```

**Inline SVG pattern** (from RESEARCH.md Pattern 4 — decorative, aria-hidden):
```tsx
// All icons: aria-hidden="true" focusable="false" — decorative, card title provides context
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
  {/* path data varies per card */}
</svg>
```

**Service card pattern** (from RESEARCH.md Code Examples):
```tsx
// CLS-safe hover border: always present at rest (transparent), accent on hover
// Avoids layout shift from border appearing/disappearing
<div className="bg-surface p-6 rounded-lg border-t-2 border-t-transparent hover:border-t-accent transition-colors duration-150">
  <div className="mb-4">{icon}</div>
  <h3 className="font-heading text-2xl font-bold text-text-primary mb-2">{title}</h3>
  <p className="text-base text-text-muted">{description}</p>
</div>
```

**SVC-06 city list pattern** (server-rendered from lib/business.ts — SEO signal):
```tsx
// Card 6: city names from BUSINESS.serviceCities — never hardcoded
const allCities = [
  ...BUSINESS.serviceCities.la,
  ...BUSINESS.serviceCities.oc,
].join(', ')

// In card description:
<p className="text-base text-text-muted">{allCities}</p>
```

**Grid layout:**
```tsx
<div className="grid grid-cols-1 md:grid-cols-2 gap-8">
  {/* 6 cards */}
</div>
```

---

### `components/ReviewsSection.tsx` (component, request-response)

**Analog:** `app/page.tsx` (static Server Component — no runtime imports needed)

**No external imports** — all review content is static literals per CONTEXT.md D-10.

**Five-star SVG row pattern** (from RESEARCH.md Code Examples):
```tsx
// Decorative — aria-hidden on the container div, not individual SVGs
<div aria-hidden="true" className="flex gap-1 mb-3">
  {[1, 2, 3, 4, 5].map((i) => (
    <svg key={i} width="16" height="16" viewBox="0 0 24 24" fill="#f97316" aria-hidden="true" focusable="false">
      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
    </svg>
  ))}
</div>
```

**Review card pattern:**
```tsx
const reviews = [
  { quote: 'Called at 8am, tech was at our place by 10...', name: 'Marcus T.', neighborhood: 'Silver Lake' },
  { quote: 'Replaced our opener and the panel after it got hit...', name: 'Jennifer R.', neighborhood: 'Irvine' },
  { quote: 'Fast, clean, and honest. Quoted the job over the phone...', name: 'David M.', neighborhood: 'Torrance' },
]

// Grid:
<div className="grid grid-cols-1 md:grid-cols-3 gap-6">
  {reviews.map((r) => (
    <div key={r.name} className="bg-surface p-6 rounded-lg">
      {/* stars */}
      <blockquote className="text-base text-text-primary italic leading-[1.5] mb-4">
        &ldquo;{r.quote}&rdquo;
      </blockquote>
      <p className="text-sm text-text-primary">{r.name}</p>
      <p className="text-sm text-text-muted">{r.neighborhood}</p>
    </div>
  ))}
</div>
```

---

### `components/ServiceAreaSection.tsx` (component, request-response)

**Analog:** `app/page.tsx` lines 2, 36-39 (BUSINESS import + ALL_SERVICE_CITIES array spread pattern)

**Import pattern** (identical to page.tsx usage):
```tsx
import { BUSINESS } from '@/lib/business'
// Uses BUSINESS.serviceCities.la and BUSINESS.serviceCities.oc directly
```

**Core pattern — two-column city list:**
```tsx
export default function ServiceAreaSection() {
  return (
    <section className="py-8 lg:py-12">
      <div className="max-w-screen-xl mx-auto px-4 lg:px-8">
        <h2 className="font-heading text-2xl font-bold text-text-primary mb-8">
          Serving Los Angeles &amp; Orange County
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div>
            <p className="text-sm text-text-muted uppercase tracking-[0.05em] mb-3">
              Los Angeles County
            </p>
            <ul className="text-base text-text-primary space-y-1">
              {BUSINESS.serviceCities.la.map((city) => (
                <li key={city}>{city}</li>
              ))}
            </ul>
          </div>
          <div>
            <p className="text-sm text-text-muted uppercase tracking-[0.05em] mb-3">
              Orange County
            </p>
            <ul className="text-base text-text-primary space-y-1">
              {BUSINESS.serviceCities.oc.map((city) => (
                <li key={city}>{city}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
```

**Server-render guarantee:** `BUSINESS.serviceCities` is imported at module level — city names are baked into HTML at render time (SEO signal, SVC-06).

---

### `components/StickyMobileCTABar.tsx` (component, request-response)

**Analog:** `app/page.tsx` lines 56-59 (tel: link pattern with BUSINESS.phone and BUSINESS.phoneDisplay)

**Established tel: link pattern** (from page.tsx line 56-58):
```tsx
// From page.tsx — the canonical phone link pattern:
<a href={`tel:${BUSINESS.phone}`}>{BUSINESS.phoneDisplay}</a>
```

**Import pattern:**
```tsx
import { BUSINESS } from '@/lib/business'
```

**Core pattern** (from RESEARCH.md Pattern 5, verified against MDN sticky spec):
```tsx
export default function StickyMobileCTABar() {
  return (
    // md:hidden — hidden at >= 768px (desktop)
    // sticky bottom-0 — CSS-only, no JS required (D-13)
    // h-14 — 56px height (WCAG touch target >= 44px)
    <div className="sticky bottom-0 md:hidden bg-surface border-t border-[#334155] h-14 flex items-stretch">
      <a
        href={`tel:${BUSINESS.phone}`}
        className="flex items-center justify-center gap-2 w-full bg-accent text-white text-base font-medium"
      >
        {/* Phone icon — decorative, aria-hidden */}
        <svg
          aria-hidden="true"
          focusable="false"
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 13.5 19.79 19.79 0 0 1 1.62 4.87 2 2 0 0 1 3.6 2.69h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L7.91 10a16 16 0 0 0 6.12 6.12l.94-.94a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 17.29z" />
        </svg>
        Call Now — {BUSINESS.phoneDisplay}
      </a>
    </div>
  )
}
```

**Critical constraint:** `position: sticky` (not `fixed`) — parent `<main>` and `<body>` must NOT have `overflow: hidden`. Current `app/layout.tsx` has no overflow set — maintain this.

---

### `public/hero.jpg` (static asset, file-I/O)

**Analog:** `public/og-image.png` (static asset placement convention)

**Pattern:** Files in `public/` are served at root URL (`/hero.jpg`). Referenced in HeroSection as `src="/hero.jpg"`.

**Source:** Unsplash/Pexels free tier — search "garage door repair technician" landscape orientation. Recommended dimensions: 1920×1080px. `next/image` generates optimized srcset automatically.

**Fallback:** If file is absent during development, the hero section renders with the gradient overlay visible but no photo (the `<Image>` component will throw a build-time error if the file is missing at `next build`). For `next dev`, it resolves at request time — a 404 on the image is non-fatal to page render.

---

## Shared Patterns

### NAP Data Import
**Source:** `lib/business.ts` (lines 5-32) — verified in all Phase 1 files
**Apply to:** `HeroSection.tsx`, `ServiceAreaSection.tsx`, `StickyMobileCTABar.tsx`, `ServicesSection.tsx` (SVC-06)
```tsx
import { BUSINESS } from '@/lib/business'
// For flat city array:
import { BUSINESS, ALL_SERVICE_CITIES } from '@/lib/business'
```

### Tel: Link Pattern
**Source:** `app/page.tsx` lines 56-58
**Apply to:** `StickyMobileCTABar.tsx` (and future Phase 3 CTA buttons)
```tsx
<a href={`tel:${BUSINESS.phone}`}>{BUSINESS.phoneDisplay}</a>
```
**Rule:** Phone display text always from `BUSINESS.phoneDisplay`. Href always from `BUSINESS.phone`. Never hardcoded.

### Server Component — No 'use client'
**Source:** `app/page.tsx`, `app/layout.tsx`, `app/robots.ts`, `app/sitemap.ts` — none have `'use client'`
**Apply to:** ALL 6 new components + modified files
```tsx
// No 'use client' directive — Server Component by default in App Router
// No useState, useEffect, useRef, or any React hooks
// No onClick, onChange, or any event handler props
export default function ComponentName() {
  return ( /* pure JSX */ )
}
```

### Tailwind v4 Token Usage
**Source:** `app/globals.css` (after modification) + RESEARCH.md Pattern 1
**Apply to:** All components
```tsx
// Generated utility classes (from @theme):
// bg-base, bg-surface, bg-accent
// text-text-primary, text-text-muted, text-accent
// font-body, font-heading

// Fallback arbitrary syntax if utility not generated:
// bg-(--color-surface)   or   bg-[var(--color-surface)]
```

### JSON-LD Script Block
**Source:** `app/page.tsx` lines 47-51
**Apply to:** `app/page.tsx` only (preserve unchanged)
```tsx
<script
  type="application/ld+json"
  dangerouslySetInnerHTML={{
    __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c'),
  }}
/>
```

### Section Layout Wrapper
**Source:** RESEARCH.md Architecture Patterns + UI-SPEC Layout Contract
**Apply to:** All section components (TrustBar, ServicesSection, ReviewsSection, ServiceAreaSection)
```tsx
// Standard section wrapper — consistent vertical rhythm
<section className="py-8 lg:py-12">
  <div className="max-w-screen-xl mx-auto px-4 lg:px-8">
    {/* content */}
  </div>
</section>
```

### Inline SVG — Decorative Icon
**Source:** RESEARCH.md Pattern 4 + UI-SPEC Accessibility Constraints
**Apply to:** `ServicesSection.tsx` (6 icons), `ReviewsSection.tsx` (star SVGs), `StickyMobileCTABar.tsx` (phone icon)
```tsx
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
  {/* path/polygon data */}
</svg>
```

---

## No Analog Found

No files fall into this category. All patterns have direct analogs in the existing codebase or verified RESEARCH.md patterns. The only genuinely novel element is `next/image` with `fill` — no existing file uses it — but the pattern is fully specified in RESEARCH.md Pattern 3 with verified Next.js 16.2.4 docs.

---

## Anti-Patterns (Planner Must Include as Guards)

| Anti-Pattern | Rule | Source |
|---|---|---|
| `'use client'` on any Phase 2 file | Hard block — CLAUDE.md Rule 1 | CLAUDE.md |
| `priority` prop on `<Image>` | Deprecated in Next.js 16 — use `loading="eager"` + `fetchPriority="high"` | RESEARCH.md State of the Art |
| `@tailwind base/components/utilities` in CSS | Invalid in Tailwind v4 — causes parse error | RESEARCH.md State of the Art |
| Hardcoded phone, name, or city values | Must come from `lib/business.ts` | CLAUDE.md Rule 3 |
| `position: fixed` on sticky bar | Breaks `md:hidden` and overlaps desktop content | RESEARCH.md Pitfall 1 |
| `overflow: hidden` on `<main>` or `<body>` | Breaks `position: sticky` on StickyMobileCTABar | RESEARCH.md Pitfall 2 |
| Declaring tokens only in `:root` without `@theme` | Tokens won't generate Tailwind utilities | RESEARCH.md Pitfall 5 |
| `<Image fill>` without `position: relative` on parent | Image escapes hero container | RESEARCH.md Pitfall 6 |
| `prefers-color-scheme` dark block in globals.css | Must be removed — always-dark site | UI-SPEC CSS Token Declarations |

---

## Metadata

**Analog search scope:** `/Users/db/Desktop/apps/Const/app/`, `/Users/db/Desktop/apps/Const/lib/`
**Files scanned:** 8 (`layout.tsx`, `page.tsx`, `globals.css`, `robots.ts`, `sitemap.ts`, `lib/business.ts`, `next.config.ts`, `package.json`)
**Components directory:** Does not exist yet — all 6 component files are net-new
**Pattern extraction date:** 2026-04-22
