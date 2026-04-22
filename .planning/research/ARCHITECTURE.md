# Architecture Patterns

**Domain:** Local service business landing page (garage door company, LA/OC)
**Stack:** Next.js App Router (v15+), Vercel deployment
**Researched:** 2026-04-21
**Confidence:** HIGH — sourced directly from current Next.js official docs (v16.2.4)

---

## Recommended Architecture

A single-page, statically generated Next.js application with one server-side Route Handler for form submission. No database. No auth. The entire application is a static HTML shell with one interactive island (the lead form) and one API endpoint.

```
Browser
  └── GET /                    → Static HTML (SSG at build time)
        ├── <head>             → Metadata API (title, description, OG, JSON-LD)
        ├── <body>
        │     ├── <Header>     → Logo, phone CTA (Server Component)
        │     ├── <Hero>       → H1, value prop, CTA button (Server Component)
        │     ├── <Services>   → Service cards (Server Component)
        │     ├── <TrustBar>   → Stats, badges (Server Component)
        │     ├── <LeadForm>   → 3-field form (Client Component)
        │     ├── <ServiceArea>→ LA/OC coverage, map (Server Component)
        │     └── <Footer>     → Address, phone, license (Server Component)
        └── POST /api/lead     → Route Handler (email notification)
```

The page is fully server-rendered at build time. Only the LeadForm component requires the `'use client'` directive for controlled inputs and submit state. Everything else is a Server Component — no JavaScript shipped for static sections.

---

## Component Boundaries

### Server Components (no `'use client'`)

| Component | File | Responsibility | Communicates With |
|-----------|------|----------------|-------------------|
| `RootLayout` | `app/layout.tsx` | HTML shell, font loading, global metadata defaults | All pages |
| `Header` | `app/components/Header.tsx` | Logo, company name, phone number as `<a href="tel:">`, sticky nav | None |
| `Hero` | `app/components/Hero.tsx` | H1 headline, subheadline, background image, primary CTA button linking to form | LeadForm (anchor scroll) |
| `Services` | `app/components/Services.tsx` | Grid of service cards (installation, repair, residential, commercial) | None |
| `TrustBar` | `app/components/TrustBar.tsx` | Years in business, licensed/insured badge, service area callout, review count | None |
| `ServiceArea` | `app/components/ServiceArea.tsx` | City list for LA/OC, static map image, location-specific copy | None |
| `Footer` | `app/components/Footer.tsx` | Business address, phone, license number, copyright | None |
| `JsonLd` | `app/components/JsonLd.tsx` | Injects `<script type="application/ld+json">` for LocalBusiness schema | None |

### Client Components (`'use client'` required)

| Component | File | Responsibility | Why Client |
|-----------|------|----------------|-----------|
| `LeadForm` | `app/components/LeadForm.tsx` | Controlled inputs (name, phone, service type), submit handler, loading state, success/error display | User interaction, `useState`, `fetch` |

### Route Handlers (API)

| File | Method | Responsibility |
|------|--------|----------------|
| `app/api/lead/route.ts` | `POST` | Receives form JSON, validates fields, sends email via Resend/Nodemailer, returns `{ success: boolean }` |

### Special Files (Next.js Conventions)

| File | Purpose |
|------|---------|
| `app/layout.tsx` | Root layout — font loading, global metadata, `<html lang="en">` |
| `app/page.tsx` | Landing page — composes all section components |
| `app/sitemap.ts` | Generates `sitemap.xml` at build time |
| `app/robots.ts` | Generates `robots.txt` |
| `public/favicon.ico` | Browser tab icon |
| `public/opengraph-image.jpg` | Static OG image for social sharing |

---

## Data Flow

### Page Render (GET /)

```
Build time (SSG):
  next build
    → app/page.tsx renders all Server Components
    → Static HTML emitted to .next/static
    → Deployed to Vercel CDN edge

Request time:
  Browser GET / → Vercel CDN → static HTML + JS chunks
  Browser parses HTML → hydrates LeadForm only
  (All other sections: zero client JS)
```

### Form Submission (POST /api/lead)

```
User fills LeadForm (name, phone, service type)
  → LeadForm.handleSubmit()
  → Client-side validation (non-empty, phone format)
  → fetch('POST /api/lead', { body: JSON.stringify(fields) })
      → app/api/lead/route.ts receives request
      → request.json() parses body
      → Server-side validation (zod schema)
      → Email library sends notification to company inbox
            FROM: noreply@yourdomain.com
            TO:   company@example.com
            BODY: name, phone, service type, timestamp
      → return Response.json({ success: true }, { status: 200 })
          OR return Response.json({ error: '...' }, { status: 400 })
  → LeadForm receives response
  → success: show thank-you message, hide form
  → error: show error message, re-enable submit button
```

No database. No queue. No webhook. The Route Handler is synchronous — it awaits the email send and returns. For v1 this is sufficient; email delivery is fast enough that users will not experience a timeout.

---

## Page Structure (App Router Conventions)

```
app/
├── layout.tsx          ← Root layout: fonts, global metadata defaults
├── page.tsx            ← Landing page composition
├── sitemap.ts          ← Auto-generates /sitemap.xml
├── robots.ts           ← Auto-generates /robots.txt
├── api/
│   └── lead/
│       └── route.ts    ← POST handler for form submission
├── components/
│   ├── Header.tsx
│   ├── Hero.tsx
│   ├── Services.tsx
│   ├── TrustBar.tsx
│   ├── LeadForm.tsx    ← 'use client'
│   ├── ServiceArea.tsx
│   ├── Footer.tsx
│   └── JsonLd.tsx
└── lib/
    └── email.ts        ← Email sending abstraction (called by route handler)

public/
├── favicon.ico
├── opengraph-image.jpg
└── images/
    ├── hero-bg.jpg     ← Hero background
    └── [other images]
```

The `app/page.tsx` is a Server Component that imports and arranges all section components in DOM order:

```tsx
// app/page.tsx
import Header from './components/Header'
import Hero from './components/Hero'
import Services from './components/Services'
import TrustBar from './components/TrustBar'
import LeadForm from './components/LeadForm'
import ServiceArea from './components/ServiceArea'
import Footer from './components/Footer'
import JsonLd from './components/JsonLd'

export default function Page() {
  return (
    <>
      <JsonLd />
      <Header />
      <main>
        <Hero />
        <Services />
        <TrustBar />
        <section id="contact">
          <LeadForm />
        </section>
        <ServiceArea />
      </main>
      <Footer />
    </>
  )
}
```

The `id="contact"` on the LeadForm section enables the Hero CTA button to scroll to it via `<a href="#contact">`.

---

## SEO Architecture

### Metadata API (app/layout.tsx and app/page.tsx)

Static metadata export from `app/page.tsx` — no `generateMetadata` needed since this is a single static page:

```tsx
// app/page.tsx
export const metadata: Metadata = {
  title: 'Garage Door Repair Los Angeles & Orange County | [Company Name]',
  description: 'Same-day garage door repair and installation in Los Angeles and Orange County. Licensed & insured. Call now for a free quote.',
  keywords: ['garage door repair Los Angeles', 'garage door repair Orange County', ...],
  openGraph: {
    title: 'Garage Door Repair LA & OC | [Company Name]',
    description: '...',
    url: 'https://yourdomain.com',
    siteName: '[Company Name]',
    images: [{ url: '/opengraph-image.jpg', width: 1200, height: 630 }],
    locale: 'en_US',
    type: 'website',
  },
  alternates: {
    canonical: 'https://yourdomain.com',
  },
  robots: {
    index: true,
    follow: true,
  },
}
```

The root layout (`app/layout.tsx`) sets a `metadataBase` so all relative URLs in metadata resolve correctly:

```tsx
export const metadata: Metadata = {
  metadataBase: new URL('https://yourdomain.com'),
}
```

### JSON-LD Schema (LocalBusiness)

Injected via a dedicated `JsonLd` Server Component using a `<script>` tag with `dangerouslySetInnerHTML`. This is the correct App Router pattern — do not use third-party schema libraries that rely on `<head>` injection at runtime.

```tsx
// app/components/JsonLd.tsx
export default function JsonLd() {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    name: '[Company Name]',
    description: 'Garage door repair and installation in Los Angeles and Orange County.',
    telephone: '+1-XXX-XXX-XXXX',
    url: 'https://yourdomain.com',
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Los Angeles',
      addressRegion: 'CA',
      addressCountry: 'US',
    },
    areaServed: [
      { '@type': 'City', name: 'Los Angeles' },
      { '@type': 'City', name: 'Orange County' },
    ],
    serviceArea: {
      '@type': 'GeoCircle',
      geoMidpoint: {
        '@type': 'GeoCoordinates',
        latitude: 34.0522,
        longitude: -118.2437,
      },
      geoRadius: '80000',
    },
    openingHours: 'Mo-Su 07:00-20:00',
    priceRange: '$$',
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Garage Door Services',
      itemListElement: [
        { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Garage Door Repair' } },
        { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Garage Door Installation' } },
      ],
    },
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  )
}
```

Placement: render `<JsonLd />` before `<Header />` in `app/page.tsx`. Next.js hoists script tags in Server Components to `<head>` correctly.

### Sitemap (app/sitemap.ts)

Single-page site requires a minimal sitemap. Use the `sitemap.ts` file convention — Next.js auto-serves it at `/sitemap.xml`:

```ts
// app/sitemap.ts
import type { MetadataRoute } from 'next'

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: 'https://yourdomain.com',
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 1,
    },
  ]
}
```

### Robots (app/robots.ts)

```ts
// app/robots.ts
import type { MetadataRoute } from 'next'

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: '*', allow: '/' },
    sitemap: 'https://yourdomain.com/sitemap.xml',
  }
}
```

### Semantic HTML Heading Hierarchy

Critical for local SEO — one `<h1>` per page, logically nested headings:

```
<h1>  → Hero: "Garage Door Repair in Los Angeles & Orange County"
<h2>  → Services: "Our Services"
  <h3> → "Spring Replacement"
  <h3> → "Garage Door Installation"
  <h3> → "Emergency Repair"
<h2>  → TrustBar: "Why Choose Us"
<h2>  → LeadForm: "Get a Free Quote"
<h2>  → ServiceArea: "Areas We Serve"
```

---

## Performance Architecture

### Font Loading (app/layout.tsx)

Use `next/font/google` — fonts are self-hosted by Next.js at build time, eliminating Google Fonts network requests and preventing layout shift:

```tsx
// app/layout.tsx
import { Inter } from 'next/font/google'

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',    // 'swap' prevents invisible text during font load
  variable: '--font-inter',
})

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={inter.variable}>
      <body>{children}</body>
    </html>
  )
}
```

Use CSS variable approach (`variable: '--font-inter'`) rather than `className` directly — this allows Tailwind to reference the font via `font-sans` if configured.

### Image Optimization (next/image)

**Hero background image** — this is the LCP element. Use `loading="eager"` and `fetchPriority="high"` (replaces the deprecated `priority` prop as of Next.js 16):

```tsx
// app/components/Hero.tsx
import Image from 'next/image'
import heroBg from '@/public/images/hero-bg.jpg'

export default function Hero() {
  return (
    <section className="relative">
      <Image
        src={heroBg}
        alt="Garage door installation in Los Angeles"
        fill
        loading="eager"
        fetchPriority="high"
        placeholder="blur"   // auto-generated for static imports
        sizes="100vw"
        className="object-cover"
        quality={85}
      />
      {/* ... text overlay */}
    </section>
  )
}
```

**Service images and below-fold images** — lazy load by default (omit `loading="eager"`):

```tsx
<Image
  src="/images/garage-repair.jpg"
  alt="Garage door spring repair"
  width={400}
  height={300}
  sizes="(max-width: 768px) 100vw, 400px"
  quality={75}
/>
```

Key rules:
- Always set `sizes` when the image width varies by viewport — prevents unnecessarily large downloads
- Use static imports for local images — Next.js auto-provides `width`, `height`, and `blurDataURL`
- Default `quality={75}` is fine for most images; hero can go to 85 for visual quality

### Lazy Loading Non-Critical Sections

The page is static HTML — the browser renders it without JavaScript. Client JS is only hydrated for `LeadForm`. For large below-fold sections (ServiceArea with a map image), standard `loading="lazy"` on images is sufficient.

No manual `React.lazy()` or dynamic imports needed for this scope — the only Client Component is LeadForm, which is small and already code-split automatically by Next.js.

### Core Web Vitals Targets

| Metric | Target | How Achieved |
|--------|--------|--------------|
| LCP | < 2.5s | Hero image: `loading="eager"`, `fetchPriority="high"`, static import (blur placeholder), served from CDN |
| CLS | < 0.1 | `next/image` reserves space via `width`/`height` or `fill`; `next/font` eliminates font-swap shift |
| INP | < 200ms | Minimal client JS; only LeadForm hydrated; no heavy third-party scripts |
| TTFB | < 600ms | Static HTML from Vercel CDN edge; no SSR compute on request |

---

## Build Order (Dependencies Between Components)

Build in this order to avoid blocked work:

```
Phase 1 — Foundation (no dependencies)
  1. RootLayout (app/layout.tsx)
     - Fonts, global CSS, <html> shell
     - Nothing else can render without this

  2. JsonLd (app/components/JsonLd.tsx)
     - Pure data, no UI dependencies
     - Validates schema structure early

Phase 2 — Static Sections (depend on layout only)
  3. Header
     - Logo, phone number
     - No dependencies on other components

  4. Footer
     - Address, license, phone
     - Often shares data constants with Header (phone number)
     - Define shared constants in lib/constants.ts

  5. Hero
     - Requires hero image asset in public/
     - Anchor link to #contact (LeadForm section) — build before testing scroll
     - LCP element — test Lighthouse immediately after

  6. Services
     - Service card data — define in lib/services.ts
     - No dependencies

  7. TrustBar
     - Static copy — no dependencies

  8. ServiceArea
     - City list data — define in lib/locations.ts

Phase 3 — Interactive (depends on API endpoint)
  9. app/api/lead/route.ts
     - Implement and test email sending independently (curl/Postman)
     - Requires environment variables (email service API key)
     - Must be working before LeadForm is integrated

  10. LeadForm
      - Depends on /api/lead being functional
      - Client Component — test form states: idle, loading, success, error

Phase 4 — SEO Files (depend on domain being known)
  11. app/sitemap.ts — requires final domain URL
  12. app/robots.ts  — requires final domain URL
  13. Metadata in page.tsx — finalize title/description copy

Phase 5 — Polish
  14. opengraph-image.jpg — static asset, add to public/
  15. favicon.ico — add to app/
  16. Lighthouse audit — Core Web Vitals verification
```

**Key dependency:** LeadForm cannot be meaningfully tested until the `/api/lead` Route Handler is built and the email service is configured. Build the API endpoint first, test it standalone, then build the form UI.

**Key independence:** All static sections (Hero, Services, TrustBar, ServiceArea, Header, Footer) are completely independent of each other and can be built in any order or in parallel.

---

## Anti-Patterns to Avoid

### Anti-Pattern 1: Making the whole page a Client Component

**What:** Adding `'use client'` to `app/page.tsx` or a parent layout because the form needs it.
**Why bad:** Forces all static sections (Hero, Services, etc.) to ship as client-side JavaScript, bloating the bundle, hurting LCP, and preventing static generation.
**Instead:** Only `LeadForm.tsx` gets `'use client'`. All other components stay as Server Components.

### Anti-Pattern 2: Using Pages Router API routes (`/pages/api/`)

**What:** Creating form handler in `pages/api/lead.ts` instead of `app/api/lead/route.ts`.
**Why bad:** Mixes two routers. With App Router, use Route Handlers exclusively.
**Instead:** `app/api/lead/route.ts` with exported `POST` function.

### Anti-Pattern 3: JSON-LD via third-party head injection libraries

**What:** Using `next-seo` or `react-schemaorg` patterns designed for Pages Router.
**Why bad:** These rely on `next/head` which doesn't exist in App Router. They add unnecessary dependencies.
**Instead:** Inline `<script type="application/ld+json">` in a Server Component with `dangerouslySetInnerHTML`.

### Anti-Pattern 4: `<img>` instead of `next/image` for hero

**What:** Using a plain `<img>` or CSS `background-image` for the hero.
**Why bad:** No automatic WebP conversion, no lazy loading control, no blur placeholder, no srcset generation — directly hurts LCP and CLS scores.
**Instead:** `<Image fill loading="eager" fetchPriority="high">` inside a `position: relative` container.

### Anti-Pattern 5: Hardcoding the domain in metadata and sitemap without `metadataBase`

**What:** Using relative paths in `openGraph.images` without setting `metadataBase`.
**Why bad:** Next.js cannot resolve relative URLs in metadata; OG images will be broken on social shares.
**Instead:** Set `metadataBase: new URL('https://yourdomain.com')` in the root layout metadata export.

### Anti-Pattern 6: Shipping contact form without server-side validation

**What:** Trusting client-side validation alone in LeadForm.
**Why bad:** Any POST to `/api/lead` bypasses the browser form. Without server validation, spam or malformed payloads trigger emails.
**Instead:** Validate with zod in `app/api/lead/route.ts` before calling the email service. Return 400 for invalid payloads.

---

## Sources

- Next.js Metadata API (official docs, v16.2.4, 2026-04-21): https://nextjs.org/docs/app/getting-started/metadata-and-og-images
- Next.js Route Handlers (official docs, v16.2.4, 2026-04-21): https://nextjs.org/docs/app/api-reference/file-conventions/route
- Next.js Image Component (official docs, v16.2.4, 2026-04-21): https://nextjs.org/docs/app/api-reference/components/image
- Next.js Font Optimization (official docs, v16.2.4, 2026-04-21): https://nextjs.org/docs/app/getting-started/fonts
- Next.js Sitemap file convention (official docs, v16.2.4, 2026-04-21): https://nextjs.org/docs/app/api-reference/file-conventions/metadata/sitemap
- Confidence: HIGH — all claims sourced from current official Next.js documentation
