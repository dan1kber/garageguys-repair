# Phase 1: SEO Foundation - Research

**Researched:** 2026-04-21
**Domain:** Next.js 15 App Router — SEO infrastructure, metadata API, JSON-LD, sitemap, robots
**Confidence:** HIGH

---

<user_constraints>
## User Constraints (from CONTEXT.md)

### Locked Decisions

- **D-01:** Company name: Garage Guys
- **D-02:** Phone: `+14246664148` (display as (424) 666-4148)
- **D-03:** No fixed address — mobile service operation. Omit `address` from JSON-LD; use `areaServed` instead.
- **D-04:** No CA contractor license number — omit license badge from trust bar entirely (Phase 2 concern)
- **D-05:** Hours: 24/7 (`Mo-Su 00:00-23:59` in schema openingHoursSpecification)
- **D-06:** Service area cities — LA: Los Angeles, Pasadena, Burbank, Glendale, Santa Monica, Long Beach, Torrance; OC: Anaheim, Santa Ana, Irvine, Huntington Beach, Garden Grove
- **D-07:** Stack: Next.js 15 (App Router) + TypeScript + Tailwind CSS v4 — initialize with `create-next-app`
- **D-08:** `app/page.tsx` must never have `'use client'`
- **D-09:** `LeadForm.tsx` will be the only Client Component (Phase 3 concern)
- **D-10:** Metadata lives in root `app/layout.tsx` using the `metadata` export — title template: `"%s | Garage Guys"`
- **D-11:** Page-level title: `"Garage Door Repair in Los Angeles & Orange County | Garage Guys"`
- **D-12:** Meta description: under 160 chars, local signal + CTA
- **D-13:** JSON-LD: `LocalBusiness` type in a Server Component as `<script type="application/ld+json">` — NOT useEffect
- **D-14:** Canonical URL: `https://garageguys.repair` (non-www)
- **D-15:** `robots.ts` gated on `VERCEL_ENV === 'production'`
- **D-16:** OG image: static PNG at `/public/og-image.png` (1200×630)

### Claude's Discretion

- OG image content/design (placeholder acceptable for Phase 1)
- Exact openingHoursSpecification format in JSON-LD (follow schema.org spec)
- `create-next-app` flags (src/ directory, import alias — sensible defaults)
- sitemap.ts implementation details (single URL, changeFrequency, priority)

### Deferred Ideas (OUT OF SCOPE)

- Dynamic OG image generation via Next.js `ImageResponse` — v2 enhancement
- Multi-city landing pages (/los-angeles, /orange-county) — v2
- FAQ schema markup — v2
</user_constraints>

---

<phase_requirements>
## Phase Requirements

| ID | Description | Research Support |
|----|-------------|------------------|
| SEO-01 | Keyword-first meta title and meta description under 160 chars with local signal and CTA | metadata export in layout.tsx + page.tsx override; title template pattern verified |
| SEO-02 | LocalBusiness JSON-LD with name, phone, areaServed (LA+OC cities), openingHours, serviceType | `<script>` in Server Component with dangerouslySetInnerHTML; schema.org patterns verified |
| SEO-03 | `app/sitemap.ts` and `app/robots.ts` generated; production robots allows, non-production blocks | MetadataRoute.Sitemap and MetadataRoute.Robots APIs verified; VERCEL_ENV gating pattern documented |
| SEO-04 | Canonical URL set; www vs non-www 301 redirect on Vercel | `alternates.canonical` in metadata + `metadataBase`; Vercel redirect via vercel.json |
| SEO-05 | Open Graph meta tags (title, description, image) for social sharing | `openGraph` and `twitter` fields in metadata export verified |
| SEO-06 | All page content server-rendered — `app/page.tsx` is never a Client Component | CLAUDE.md rule enforced by never adding `'use client'` to page.tsx |
</phase_requirements>

---

## Summary

Phase 1 is a pure infrastructure build on a greenfield Next.js 15 project. No visible UI is produced — the deliverables are a correctly scaffolded project with all SEO signals present in the server-rendered HTML from the first deploy.

Next.js 15's App Router provides first-class support for every SEO deliverable in this phase through its metadata API. The `metadata` export (static) and `generateMetadata()` (dynamic) handle title, description, Open Graph, canonical, and Twitter card tags. The `app/sitemap.ts` and `app/robots.ts` file conventions generate `/sitemap.xml` and `/robots.txt` at known paths. JSON-LD is rendered via a native `<script>` tag in a Server Component — the official Next.js recommendation is explicit that `next/script` should NOT be used for structured data.

The one non-obvious setup concern is Tailwind CSS v4. The v4 installation flow differs from v3: it uses `@tailwindcss/postcss` as the PostCSS plugin and a single `@import "tailwindcss"` directive in globals.css with no `tailwind.config.js` required. The `--tailwind` flag in `create-next-app` now installs v4 by default (as of Next.js 15.2+), so using the flag with `create-next-app@latest` (which resolves to Next.js 16.2.4) should produce a v4 setup — but this should be confirmed after scaffolding.

**Primary recommendation:** Scaffold with `create-next-app`, then wire all metadata, sitemap, robots, and JSON-LD into `app/layout.tsx` and `app/page.tsx` as Server Components. All SEO-01 through SEO-06 requirements can be satisfied without any client-side JavaScript.

---

## Architectural Responsibility Map

| Capability | Primary Tier | Secondary Tier | Rationale |
|------------|-------------|----------------|-----------|
| Page metadata (title, description, OG, canonical) | Frontend Server (SSR) | — | Next.js metadata API renders tags into `<head>` server-side |
| LocalBusiness JSON-LD schema | Frontend Server (SSR) | — | Script tag injected by Server Component; never client-side |
| sitemap.xml generation | Frontend Server (SSR) | — | `app/sitemap.ts` is a Route Handler cached at build time |
| robots.txt generation | Frontend Server (SSR) | — | `app/robots.ts` is a Route Handler; env gating at request time |
| NAP data (name, phone, service area) | Frontend Server (SSR) | — | `lib/business.ts` module imported by Server Components only |
| OG image asset | CDN / Static | — | Static PNG in `/public`, served directly by Vercel CDN |
| Project scaffold | — | — | Build-time concern, not a runtime tier |

---

## Standard Stack

### Core

| Library | Version | Purpose | Why Standard |
|---------|---------|---------|--------------|
| next | 16.2.4 | App Router framework, metadata API, sitemap/robots conventions | Official framework; all SEO APIs built-in |
| typescript | 6.0.3 | Type safety | Required by D-07; default in create-next-app |
| tailwindcss | 4.2.4 | Utility CSS | Required by D-07; v4 is current major |
| @tailwindcss/postcss | 4.2.4 | PostCSS plugin for Tailwind v4 | v4 moved away from standalone PostCSS plugin; this replaces it |

> [VERIFIED: npm registry] — versions confirmed with `npm view` on 2026-04-21.

### Supporting (optional, for JSON-LD typing)

| Library | Version | Purpose | When to Use |
|---------|---------|---------|-------------|
| schema-dts | latest | TypeScript types for schema.org JSON-LD objects | Recommended by Next.js official docs for type-safe JSON-LD |

> [CITED: nextjs.org/docs/app/guides/json-ld] — schema-dts mentioned as community type package.

### Alternatives Considered

| Instead of | Could Use | Tradeoff |
|------------|-----------|----------|
| Native `<script>` for JSON-LD | next-seo library | next-seo adds a dependency and wraps APIs that Next.js now provides natively; not needed for App Router |
| Static `metadata` export | `generateMetadata()` function | generateMetadata adds async complexity unnecessary for static data; static export is simpler and correct for this phase |
| `app/sitemap.ts` convention | next-sitemap npm package | next-sitemap is a build-plugin approach from the Pages Router era; App Router has native support |

**Installation (after scaffold):**
```bash
# If Tailwind v4 was NOT installed by create-next-app automatically:
npm install tailwindcss@4 @tailwindcss/postcss postcss

# Optional: JSON-LD TypeScript types
npm install schema-dts
```

---

## Architecture Patterns

### System Architecture Diagram

```
Request
  │
  ▼
Vercel Edge (CDN)
  │
  ├── /sitemap.xml ──► app/sitemap.ts (Route Handler, cached)
  │                        │
  │                        └── Returns MetadataRoute.Sitemap array
  │
  ├── /robots.txt ───► app/robots.ts (Route Handler)
  │                        │
  │                        └── Reads process.env.VERCEL_ENV
  │                            ├── 'production' → allow all
  │                            └── else → disallow all
  │
  └── / ─────────────► app/layout.tsx (Server Component)
                            │
                            ├── metadata export → <head> tags
                            │     (title, description, canonical,
                            │      OG tags, Twitter card)
                            │
                            └── app/page.tsx (Server Component)
                                  │
                                  ├── imports lib/business.ts
                                  │     (name, phone, service area)
                                  │
                                  └── <script type="application/ld+json">
                                        (LocalBusiness JSON-LD)
```

### Recommended Project Structure

```
app/
├── layout.tsx          # Root layout: metadata export (title template, OG, canonical)
├── page.tsx            # Home page: JSON-LD script tag, minimal placeholder content
├── sitemap.ts          # /sitemap.xml — MetadataRoute.Sitemap
├── robots.ts           # /robots.txt — VERCEL_ENV gating
└── globals.css         # @import "tailwindcss" (Tailwind v4 entry)
lib/
├── business.ts         # NAP data: company name, phone, service cities, hours
public/
└── og-image.png        # 1200×630 OG placeholder image
postcss.config.mjs      # { plugins: { "@tailwindcss/postcss": {} } }
next.config.ts          # Minimal Next.js config
tsconfig.json           # TypeScript config (generated by create-next-app)
```

### Pattern 1: Static Metadata Export in Root Layout

**What:** Export a `metadata` constant from `app/layout.tsx` with title template, description, canonical, OG, and Twitter card fields. Child `page.tsx` overrides the title with a page-specific value.

**When to use:** All metadata that is known at build time (no async data fetch needed). This is the correct pattern for this phase.

```typescript
// app/layout.tsx
// Source: https://nextjs.org/docs/app/api-reference/functions/generate-metadata
import type { Metadata } from 'next'

export const metadata: Metadata = {
  metadataBase: new URL('https://garageguys.repair'),
  title: {
    template: '%s | Garage Guys',
    default: 'Garage Guys — Garage Door Repair LA & Orange County',
  },
  description:
    'Same-day garage door repair & installation in LA and Orange County. Licensed technicians available 24/7. Get a free estimate — we call you back in 1 hour.',
  alternates: {
    canonical: '/',
  },
  openGraph: {
    siteName: 'Garage Guys',
    images: [
      {
        url: '/og-image.png', // relative — resolved against metadataBase
        width: 1200,
        height: 630,
        alt: 'Garage Guys — Garage Door Repair in LA & Orange County',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
  },
}
```

```typescript
// app/page.tsx — overrides title for this specific page
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Garage Door Repair in Los Angeles & Orange County',
  // Renders as: "Garage Door Repair in Los Angeles & Orange County | Garage Guys"
}
```

### Pattern 2: JSON-LD in Server Component

**What:** Render a native `<script type="application/ld+json">` tag inside a Server Component. Use `JSON.stringify` with XSS mitigation (`replace(/</g, '\\u003c')`).

**When to use:** Any structured data (JSON-LD). Never use `next/script` or `useEffect` for this — per Next.js official docs: "Since JSON-LD is structured data, not executable code, a native `<script>` tag is the right choice here."

```typescript
// app/page.tsx (Server Component — no 'use client')
// Source: https://nextjs.org/docs/app/guides/json-ld
import { BUSINESS } from '@/lib/business'

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'LocalBusiness',
  name: BUSINESS.name,
  telephone: BUSINESS.phone,
  url: 'https://garageguys.repair',
  openingHoursSpecification: {
    '@type': 'OpeningHoursSpecification',
    dayOfWeek: ['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday'],
    opens: '00:00',
    closes: '23:59',
  },
  areaServed: BUSINESS.serviceCities.map((city) => ({
    '@type': 'City',
    name: city,
  })),
  serviceType: 'Garage Door Repair',
  priceRange: '$$',
}

export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c'),
        }}
      />
      {/* page content */}
    </>
  )
}
```

### Pattern 3: robots.ts with VERCEL_ENV Gating

**What:** Export a function from `app/robots.ts` that conditionally allows or blocks crawling based on `process.env.VERCEL_ENV`.

**When to use:** Any Next.js project deployed to Vercel that should block indexing on preview/staging deployments.

```typescript
// app/robots.ts
// Source: https://nextjs.org/docs/app/api-reference/file-conventions/metadata/robots
import type { MetadataRoute } from 'next'

export default function robots(): MetadataRoute.Robots {
  const isProduction = process.env.VERCEL_ENV === 'production'
  return {
    rules: {
      userAgent: '*',
      allow: isProduction ? '/' : undefined,
      disallow: isProduction ? undefined : '/',
    },
    sitemap: 'https://garageguys.repair/sitemap.xml',
  }
}
```

> **Note:** `robots.ts` uses `process.env` at request time, which makes it dynamic. This is correct behavior — cached robots.txt would ignore the env gate on preview deployments.

### Pattern 4: sitemap.ts

**What:** Export a function from `app/sitemap.ts` that returns a `MetadataRoute.Sitemap` array.

```typescript
// app/sitemap.ts
// Source: https://nextjs.org/docs/app/api-reference/file-conventions/metadata/sitemap
import type { MetadataRoute } from 'next'

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: 'https://garageguys.repair',
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 1,
    },
  ]
}
```

### Pattern 5: lib/business.ts NAP Data Module

**What:** A plain TypeScript module exporting a const object (or named consts) with all business data. No singleton complexity needed — this is static data with no side effects.

**When to use:** Every Server Component that needs to display or reference business name, phone, service area, or hours. Import from here; never hardcode these values elsewhere.

```typescript
// lib/business.ts
export const BUSINESS = {
  name: 'Garage Guys',
  phone: '+14246664148',
  phoneDisplay: '(424) 666-4148',
  url: 'https://garageguys.repair',
  hours: {
    spec: { opens: '00:00', closes: '23:59' },
    display: '24/7',
  },
  serviceCities: {
    la: [
      'Los Angeles',
      'Pasadena',
      'Burbank',
      'Glendale',
      'Santa Monica',
      'Long Beach',
      'Torrance',
    ],
    oc: [
      'Anaheim',
      'Santa Ana',
      'Irvine',
      'Huntington Beach',
      'Garden Grove',
    ],
  },
} as const
```

### Pattern 6: Tailwind CSS v4 Setup

**What:** v4 uses a PostCSS plugin (`@tailwindcss/postcss`) and CSS import instead of `tailwind.config.js`. No content paths configuration needed — v4 auto-scans.

```css
/* app/globals.css */
/* Source: https://tailwindcss.com/docs/guides/nextjs */
@import "tailwindcss";
```

```javascript
/* postcss.config.mjs */
const config = {
  plugins: {
    "@tailwindcss/postcss": {},
  },
}
export default config
```

### Anti-Patterns to Avoid

- **`'use client'` on page.tsx:** Eliminates SSR. Googlebot cannot reliably execute JavaScript. JSON-LD and metadata would not appear in the initial HTML response.
- **`next/script` for JSON-LD:** Optimized for executable scripts; causes hydration issues with structured data. Use native `<script>` tag in a Server Component.
- **`useEffect` for JSON-LD injection:** Runs client-side only; Google crawlers may not see it. Server Component `<script>` tag is the correct approach.
- **Hardcoding phone/address:** Defeats the `lib/business.ts` abstraction; creates maintenance debt when business data changes.
- **`tailwind.config.js` with v4:** v4 does not use this file for configuration. CSS-first config via `@theme` directive in globals.css is the v4 approach.
- **Relative URLs in OG images without `metadataBase`:** Next.js will not resolve relative paths in `openGraph.images` without `metadataBase` set — social sharing will break.

---

## Don't Hand-Roll

| Problem | Don't Build | Use Instead | Why |
|---------|-------------|-------------|-----|
| robots.txt generation | Custom file or string builder | `app/robots.ts` convention | Next.js handles content-type, caching, and file conventions automatically |
| sitemap.xml generation | Custom XML string builder | `app/sitemap.ts` convention | Next.js handles XML format, namespace, and caching |
| Head tag injection | `react-helmet`, manual `<Head>` | Next.js `metadata` export | App Router renders metadata server-side into `<head>` automatically; no component needed |
| JSON-LD type safety | Manual interface definitions | `schema-dts` npm package | schema-dts provides complete, accurate types for all schema.org types |

**Key insight:** Next.js 15 App Router has first-class APIs for every SEO concern in this phase. Third-party SEO libraries (next-seo, react-helmet, next-sitemap) were designed for the Pages Router era and add unnecessary complexity to App Router projects.

---

## Common Pitfalls

### Pitfall 1: `metadataBase` Missing — Relative OG Image URLs Fail

**What goes wrong:** Social platforms (Twitter, LinkedIn, Facebook) show no image in link previews. `og:image` URL is relative (e.g., `/og-image.png`) and cannot be resolved by external scrapers.

**Why it happens:** `openGraph.images` allows relative URLs, but Next.js only resolves them to absolute URLs when `metadataBase` is set. Without it, the relative path is output verbatim in the `<meta>` tag.

**How to avoid:** Always set `metadataBase: new URL('https://garageguys.repair')` in the root layout metadata export.

**Warning signs:** Running `curl` on the page shows `<meta property="og:image" content="/og-image.png">` — the path is relative, not absolute.

### Pitfall 2: Tailwind v4 Config Mismatch

**What goes wrong:** Tailwind classes do not apply; build produces no CSS output; developer thinks Tailwind is broken.

**Why it happens:** Developer follows v3 docs and creates `tailwind.config.js` with `content` array. In v4, content scanning is automatic and `@tailwindcss/postcss` is the required plugin (not the old `tailwindcss` PostCSS plugin).

**How to avoid:** After scaffold, verify `postcss.config.mjs` uses `@tailwindcss/postcss`, and `globals.css` starts with `@import "tailwindcss"`. Delete any auto-generated `tailwind.config.js` if the project was scaffolded with v3.

**Warning signs:** `npm run dev` shows no Tailwind styles applied. Running `npm list tailwindcss` shows `^3.x` instead of `^4.x`.

### Pitfall 3: robots.ts Cached at Build Time — Env Gate Ignored

**What goes wrong:** Preview deploys allow crawling (or production blocks crawling) because the `VERCEL_ENV` check was baked into a static response.

**Why it happens:** `robots.ts` is a Route Handler that is cached by default if it uses no request-time APIs. Using `process.env` at the top of the module (outside the function) may cause it to be evaluated at build time.

**How to avoid:** Read `process.env.VERCEL_ENV` inside the exported function body, not at module scope. This forces dynamic rendering on each request.

**Warning signs:** Changing deployment environment does not change robots.txt output.

### Pitfall 4: JSON-LD Address Fields Added for No-Address Business

**What goes wrong:** Schema validation errors or misleading local pack signals from a fake or empty address field.

**Why it happens:** Developers copy a generic LocalBusiness template that includes `address`. For a mobile service business with no storefront, this field should be omitted entirely.

**How to avoid:** Do not include `address` or `streetAddress` in the LocalBusiness JSON-LD. Use `areaServed` with an array of City objects instead. This is the correct pattern for service-area businesses per schema.org.

**Warning signs:** Google Rich Results Test shows a warning about address inconsistency.

### Pitfall 5: `create-next-app` Installs Tailwind v3

**What goes wrong:** Scaffold succeeds but Tailwind v3 is installed (with `tailwind.config.ts`, `content` array). Phase 1 needs v4 (per D-07).

**Why it happens:** Behavior of `--tailwind` flag changed at Next.js 15.2; older cached versions of `create-next-app` still scaffold v3.

**How to avoid:** After scaffold, run `npm list tailwindcss` to confirm version. If v3, upgrade: `npm install tailwindcss@4 @tailwindcss/postcss postcss`. Replace `tailwind.config.ts` with `postcss.config.mjs` and update `globals.css` to `@import "tailwindcss"`.

---

## Code Examples

### Complete `app/layout.tsx` Metadata

```typescript
// Source: https://nextjs.org/docs/app/api-reference/functions/generate-metadata
import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  metadataBase: new URL('https://garageguys.repair'),
  title: {
    template: '%s | Garage Guys',
    default: 'Garage Guys — Garage Door Repair',
  },
  description:
    'Same-day garage door repair & installation in LA and Orange County. Licensed technicians available 24/7. Get a free estimate — we call you back in 1 hour.',
  alternates: {
    canonical: '/',
  },
  openGraph: {
    siteName: 'Garage Guys',
    type: 'website',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Garage Guys — Garage Door Repair in LA & Orange County',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
  },
  robots: {
    // Let robots.ts handle disallow logic; metadata robots is secondary
    index: true,
    follow: true,
  },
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

### LocalBusiness openingHoursSpecification for 24/7

```json
{
  "@type": "OpeningHoursSpecification",
  "dayOfWeek": [
    "Monday", "Tuesday", "Wednesday", "Thursday",
    "Friday", "Saturday", "Sunday"
  ],
  "opens": "00:00",
  "closes": "23:59"
}
```

> [CITED: schema.org/OpeningHoursSpecification] — `dayOfWeek` accepts full day names as strings or schema.org DayOfWeek URIs. `opens`/`closes` in `HH:MM` 24-hour format.

### areaServed City Array (no fixed address pattern)

```json
{
  "areaServed": [
    { "@type": "City", "name": "Los Angeles" },
    { "@type": "City", "name": "Pasadena" },
    { "@type": "City", "name": "Burbank" },
    { "@type": "City", "name": "Glendale" },
    { "@type": "City", "name": "Santa Monica" },
    { "@type": "City", "name": "Long Beach" },
    { "@type": "City", "name": "Torrance" },
    { "@type": "City", "name": "Anaheim" },
    { "@type": "City", "name": "Santa Ana" },
    { "@type": "City", "name": "Irvine" },
    { "@type": "City", "name": "Huntington Beach" },
    { "@type": "City", "name": "Garden Grove" }
  ]
}
```

> [CITED: schema.org/LocalBusiness + authoritynw.com] — areaServed with `{ "@type": "City", "name": "..." }` is the recommended pattern for service-area businesses without a fixed address.

---

## State of the Art

| Old Approach | Current Approach | When Changed | Impact |
|--------------|------------------|--------------|--------|
| `next-sitemap` npm package | `app/sitemap.ts` convention | Next.js 13.3 (App Router) | No external package needed |
| `react-helmet` / `<Head>` from `next/head` | `metadata` export / `generateMetadata()` | Next.js 13.3 | No component-level head injection |
| `tailwind.config.js` + `postcss tailwindcss` | `postcss.config.mjs` + `@tailwindcss/postcss` + `@import "tailwindcss"` | Tailwind v4 (Jan 2025) | CSS-first config, no JS config file, automatic content scanning |
| `next-seo` library | Native Next.js metadata API | Next.js 13.3 | Entire category of library now redundant for App Router |

**Deprecated/outdated:**
- `next-sitemap`: Pages Router package; App Router has `app/sitemap.ts` natively.
- `next-seo`: Excellent library for Pages Router but unnecessary for App Router — the `metadata` export covers all its functionality.
- `tailwind.config.js` with `content` array: v3 pattern; v4 auto-scans and ignores this file.
- `<Head>` component from `next/head`: Pages Router only; App Router uses metadata exports.

---

## Assumptions Log

| # | Claim | Section | Risk if Wrong |
|---|-------|---------|---------------|
| A1 | `create-next-app@latest` (resolving to Next.js 16.2.4) installs Tailwind v4 by default via `--tailwind` flag | Standard Stack, Pitfall 5 | Would need manual Tailwind v4 upgrade step after scaffold — low risk, easy fix |
| A2 | Google accepts `openingHoursSpecification` with `closes: "23:59"` as equivalent to 24/7 for local ranking purposes | Code Examples | Could trigger a Google Business Profile hours mismatch signal — low risk given this is a JSON-LD implementation, not GBP |
| A3 | Omitting `address` entirely from LocalBusiness JSON-LD (for mobile-only business) does not cause Rich Results Test failures | Common Pitfalls | Test may flag missing recommended field — easy to verify post-implementation |

---

## Open Questions

1. **Does `--tailwind` in `create-next-app@latest` install v4 or v3?**
   - What we know: As of Next.js 15.2, Tailwind v4 support was added. `create-next-app` resolves to 16.2.4 today.
   - What's unclear: Whether the `--tailwind` flag in 16.2.4 installs v4 by default or still v3 in some environments.
   - Recommendation: After scaffold, immediately run `npm list tailwindcss` and check version. If v3, follow upgrade steps in Pitfall 5.

2. **Does `robots.ts` need `export const dynamic = 'force-dynamic'` to prevent build-time caching?**
   - What we know: Route Handlers are cached by default unless using request-time APIs. `process.env` inside a function body should trigger dynamic rendering, but Next.js docs are not entirely explicit on env var reads.
   - What's unclear: Whether reading `process.env.VERCEL_ENV` inside the function body is sufficient to prevent caching.
   - Recommendation: Add `export const dynamic = 'force-dynamic'` to `app/robots.ts` as a safety measure to guarantee per-request evaluation.

---

## Environment Availability

Step 2.6: SKIPPED — Phase 1 is a greenfield code/config build with no external service dependencies. No CLI tools, databases, or third-party APIs are required during Phase 1 execution. The only external dependency is Vercel deployment (runtime environment, not a build-time tool).

---

## Project Constraints (from CLAUDE.md)

Directives extracted from `./CLAUDE.md` that the planner must verify compliance with:

| Rule | What It Requires |
|------|-----------------|
| `app/page.tsx` NEVER `'use client'` | page.tsx must be a Server Component — never add this directive |
| `LeadForm.tsx` is the ONLY Client Component | Phase 1 creates no Client Components at all |
| NAP data lives in `lib/business.ts` | All name/phone/address references import from this module |
| JSON-LD in Server Component, NOT `useEffect` | Use native `<script>` tag with `dangerouslySetInnerHTML` in Server Component |
| All phone numbers as `<a href="tel:...">` | Any phone rendered in Phase 1 placeholder must use tel: link |
| Production `robots.ts` allows crawling; gated on `VERCEL_ENV === 'production'` | robots.ts function must check this env var |

---

## Sources

### Primary (HIGH confidence)

- [Context7: /websites/nextjs] — metadata API, generateMetadata, title template, metadataBase, alternates/canonical, openGraph, twitter card, sitemap.ts, robots.ts, JSON-LD guide, create-next-app CLI flags
- [nextjs.org/docs/app/guides/json-ld](https://nextjs.org/docs/app/guides/json-ld) — Official JSON-LD pattern: native `<script>` in Server Component; `next/script` explicitly NOT recommended
- [nextjs.org/docs/app/api-reference/file-conventions/metadata/robots](https://nextjs.org/docs/app/api-reference/file-conventions/metadata/robots) — robots.ts API, MetadataRoute.Robots type
- [tailwindcss.com/docs/guides/nextjs](https://tailwindcss.com/docs/guides/nextjs) — Tailwind v4 setup: `@tailwindcss/postcss`, `@import "tailwindcss"`, `postcss.config.mjs`
- [vercel.com/docs/environment-variables/system-environment-variables](https://vercel.com/docs/environment-variables/system-environment-variables) — VERCEL_ENV values: `production`, `preview`, `development`

### Secondary (MEDIUM confidence)

- [schema.org/LocalBusiness](https://schema.org/LocalBusiness) — areaServed, openingHoursSpecification, properties available
- [authoritynw.com/blog/service-area-businesses-gmb-schema-setup](https://authoritynw.com/blog/service-area-businesses-gmb-schema-setup/) — Service-area business schema pattern: areaServed with City type and sameAs

### Tertiary (LOW confidence)

- WebSearch results confirming Tailwind v4 default in create-next-app — contradictory signals in sources; treat as LOW until verified post-scaffold

---

## Metadata

**Confidence breakdown:**
- Standard stack: HIGH — versions confirmed via npm registry; APIs verified via Context7 (official Next.js docs)
- Architecture: HIGH — all patterns pulled from official Next.js documentation
- Pitfalls: MEDIUM — most verified with official docs; Tailwind v4 default behavior has conflicting signals (LOW for that specific item)
- JSON-LD schema: MEDIUM — schema.org patterns referenced; exact Google validation behavior not tested

**Research date:** 2026-04-21
**Valid until:** 2026-05-21 (stable APIs; Tailwind v4 and Next.js are active but APIs are stable)
