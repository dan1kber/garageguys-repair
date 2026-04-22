# Technology Stack

**Project:** Garage Door Co — LA & Orange County Landing Page
**Researched:** 2026-04-21
**Confidence:** HIGH (core framework, styling, hosting verified against official docs; email/form libraries at MEDIUM via known ecosystem patterns)

---

## Recommended Stack

### Core Framework

| Technology | Version | Purpose | Why |
|------------|---------|---------|-----|
| Next.js | 15.x (latest stable) | App Router SSR/SSG, routing, image/font optimization | React-based framework with first-class SSR support; static-site generation for the landing page means Google gets fully rendered HTML, not a JavaScript shell. App Router is the current default — Pages Router is in maintenance mode. Vercel deploys Next.js without configuration. |
| React | 19.x | UI component model | Required by Next.js 15. React 19 is stable and the App Router depends on it. No migration risk for a greenfield project. |
| TypeScript | 5.x | Type safety | `create-next-app` scaffolds TypeScript by default. Catches form schema mismatches and Route Handler payload errors at compile time. Worth the 0-cost setup at project start. |
| Node.js | 18.18.0+ | Runtime | Minimum required by Next.js 15. Use 20.x LTS for Vercel deployments. |

### Styling

| Technology | Version | Purpose | Why |
|------------|---------|---------|-----|
| Tailwind CSS | 4.x | Utility-first CSS | Tailwind v4 is the current major version. The PostCSS-based integration with Next.js is official and documented. For a single landing page, Tailwind eliminates the need for a component library — hero, services, trust signals, and form sections can all be composed with utilities. Zero runtime means no CSS-in-JS hydration overhead, which directly protects Interaction to Next Paint (INP) scores. |

**What NOT to use for styling:**
- **CSS Modules alone** — fine for isolation, but verbose for a marketing page where you want rapid visual iteration.
- **styled-components / Emotion** — CSS-in-JS has a runtime cost that hurts Core Web Vitals. Next.js 15 does not recommend CSS-in-JS for Server Components.
- **Chakra UI / MUI** — heavy component libraries are overkill for a single landing page and add bundle weight. Tailwind gives you full design control with zero abstractions to fight.

### Form Handling

| Technology | Version | Purpose | Why |
|------------|---------|---------|-----|
| React Hook Form | 7.x | Client-side form state and validation UX | Minimal re-renders — only the changed field re-renders on keystroke. `register()` API works natively with uncontrolled inputs. No dependencies. For a 3-field form (name, phone, service type) this is the standard choice. `react-hook-form` works well with both controlled selects and uncontrolled text inputs. |
| Zod | 3.x | Schema validation (client + server) | Define one schema, use it on both the client (via `zodResolver` with RHF) and the Route Handler. Prevents mismatched validation logic. For this form: `z.string().min(2)` for name, `z.string().regex(phoneRegex)` for phone, `z.enum(['installation', 'repair', 'other'])` for service type. |

**What NOT to use:**
- **Formik** — larger bundle, slower than RHF on re-renders, no advantage for a simple form.
- **Formspree / third-party form services** — routes the lead data through a third party, adds a dependency, costs money at scale. A Next.js Route Handler keeps all data in-house and is simpler to own.
- **Server Actions for form submission** — viable but adds complexity (progressive enhancement considerations, action ID security surface). A plain `fetch` to a Route Handler is easier to reason about for a single form.

### Email Notification

| Technology | Version | Purpose | Why |
|------------|---------|---------|-----|
| Resend | 4.x (`resend` npm package) | Transactional email — sends lead notification to company | Resend is the 2025 standard for Next.js email. It offers a REST API and official Node.js SDK. The free tier covers 3,000 emails/month (100/day), which is far beyond what a lead-notification use case needs. SDK integrates in ~10 lines inside a Route Handler. Requires a verified sending domain but works with any SMTP-style email address as the recipient. |

**Implementation pattern:**
```typescript
// app/api/lead/route.ts
import { Resend } from 'resend';

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(request: Request) {
  const body = await request.json();
  // validate with Zod here
  await resend.emails.send({
    from: 'leads@yourdomain.com',
    to: 'owner@garagedoorco.com',
    subject: `New Lead: ${body.name}`,
    text: `Name: ${body.name}\nPhone: ${body.phone}\nService: ${body.serviceType}`,
  });
  return Response.json({ ok: true });
}
```

**What NOT to use:**
- **Nodemailer** — requires an SMTP server or Gmail OAuth setup. More configuration, no hosted deliverability guarantees, ports often blocked on serverless. Overkill for a simple notification.
- **SendGrid** — heavier SDK, more complex setup, pricing is less favorable at low volume. Resend has a better DX for Next.js.
- **Formspree** — see above under Form Handling.

### SEO and Structured Data

| Technology | Version | Purpose | Why |
|------------|---------|---------|-----|
| Next.js built-in Metadata API | (built into Next.js 15) | `<title>`, `<meta description>`, Open Graph, robots, sitemap | Next.js 15 App Router has a first-class `metadata` export and `generateMetadata` function. No third-party library needed. Exports from `page.tsx` are automatically injected into `<head>` and visible to crawlers on first byte (SSR). This replaces `next-seo` for App Router projects. |
| JSON-LD via `<script>` tag | (no library needed) | LocalBusiness structured data | Google recommends injecting JSON-LD as a `<script type="application/ld+json">` in the page `<head>`. In Next.js App Router this is done directly in the page or layout Server Component. No library like `schema-dts` is necessary for a single static schema. For this project: `LocalBusiness` type with `@type: "HomeAndConstructionBusiness"`, `name`, `address` (LA + OC service area), `telephone`, `areaServed`, `openingHours`. |
| `next/font` | (built into Next.js 15) | Google Fonts self-hosting | Eliminates the external `fonts.googleapis.com` request. Fonts are downloaded at build time and served from the same Vercel domain. This removes a render-blocking resource and eliminates a CLS risk from font-swap. Use a variable font (e.g., `Inter`, `Geist`) for best performance. |
| `next/image` | (built into Next.js 15) | Image optimization, LCP, CLS prevention | Automatically serves WebP/AVIF, adds `width` and `height` to prevent CLS, lazy-loads below-the-fold images, and supports `priority` prop to preload the hero image (the likely LCP element). Required for passing Core Web Vitals on image-heavy landing pages. |

**What NOT to use:**
- **`next-seo`** — was the standard for Pages Router. In App Router, the built-in `metadata` API covers all the same ground natively. Adding `next-seo` creates duplicate meta tag risk.
- **`schema-dts`** — TypeScript types for schema.org. Useful for large-scale schema management, overkill for a single LocalBusiness schema. Write the JSON-LD object directly.

### Analytics and Monitoring

| Technology | Version | Purpose | Why |
|------------|---------|---------|-----|
| Vercel Analytics | `@vercel/analytics` latest | Page view tracking, visitor data | Zero-configuration analytics that works on Vercel Free tier. Enable in Vercel dashboard, add `<Analytics />` to `app/layout.tsx`. Privacy-friendly (no cookies by default). Provides traffic and page view data without a Google Analytics setup burden. |
| Vercel Speed Insights | `@vercel/speed-insights` latest | Real User Monitoring for Core Web Vitals | Reports LCP, FID/INP, CLS from real visitors. Added alongside `<Analytics />` in layout. This is distinct from Vercel Analytics — it specifically tracks Web Vitals scores per-page. Required to detect CWV regressions post-launch. |
| Google Search Console | (no npm package — external service) | Organic ranking tracking, indexing status, keyword data | Free. Connect by verifying domain ownership via a DNS TXT record or HTML file. Essential for monitoring "garage door repair Los Angeles" ranking progress and identifying crawl errors. Submit the sitemap (generated by Next.js `app/sitemap.ts`) in GSC. |

**On Google Analytics 4:**
GA4 is optional for v1. Vercel Analytics covers traffic basics. GA4 adds: conversion event tracking (form submit as a goal), demographic data, and Google Ads integration. Add GA4 if the company wants to run Google Local Services Ads later. For v1, skip GA4 to keep the setup simple and avoid the `gtag` script weight. If needed, add GA4 via `next/script` with `strategy="afterInteractive"` to avoid blocking render.

### Hosting and Deployment

| Technology | Version | Purpose | Why |
|------------|---------|---------|-----|
| Vercel | Free/Hobby tier | Hosting, CDN, serverless functions | Zero-config Next.js deployment. Route Handlers (for the lead form POST) run as serverless functions automatically. Global CDN means sub-100ms TTFB for LA/OC visitors from Vercel's San Francisco and Los Angeles edge nodes. Automatic HTTPS, preview deployments per branch, instant rollback. The free tier is sufficient for a low-traffic local business landing page. |

**What NOT to use for hosting:**
- **Netlify** — requires additional Next.js adapter configuration. Not worth the friction when Vercel is the native platform.
- **AWS Amplify / self-hosted** — significant operational overhead for a simple landing page. No benefit over Vercel at this scale.

---

## Alternatives Considered

| Category | Recommended | Alternative | Why Not |
|----------|-------------|-------------|---------|
| Styling | Tailwind CSS v4 | CSS Modules | More verbose for marketing layout; no performance benefit |
| Styling | Tailwind CSS v4 | shadcn/ui | Component library adds complexity; single page doesn't need it |
| Email | Resend | Nodemailer | SMTP config complexity, serverless port issues, no hosted deliverability |
| Email | Resend | SendGrid | Worse DX for Next.js, heavier SDK, same functionality |
| Forms | React Hook Form + Zod | Server Actions | More complexity, progressive enhancement edge cases |
| SEO | Built-in Metadata API | next-seo | next-seo is Pages Router legacy; built-in API is preferred for App Router |
| Schema | Inline JSON-LD | schema-dts | Overkill for one static schema object |
| Analytics | Vercel Analytics | Google Analytics 4 | GA4 adds script weight and setup complexity; defer to later if needed |
| Hosting | Vercel | Netlify | Requires Next.js adapter; no advantage over native Vercel |

---

## Installation

```bash
# Scaffold project (TypeScript, ESLint, App Router, Tailwind)
npx create-next-app@latest garage-door-co --typescript --eslint --app --tailwind

# Tailwind v4 PostCSS integration (if not auto-configured)
npm install tailwindcss @tailwindcss/postcss postcss

# Form handling
npm install react-hook-form zod @hookform/resolvers

# Email
npm install resend

# Analytics and performance monitoring
npm install @vercel/analytics @vercel/speed-insights
```

`package.json` dev dependencies added by scaffolding: `typescript`, `@types/node`, `@types/react`, `eslint`, `eslint-config-next`.

---

## Key Configuration Notes

**`app/layout.tsx` root layout must include:**
- `next/font` import (one variable font, applied to `<html>`)
- `<Analytics />` from `@vercel/analytics/next`
- `<SpeedInsights />` from `@vercel/speed-insights/next`
- The JSON-LD `<script>` tag for LocalBusiness schema (or placed in `app/page.tsx`)

**`app/page.tsx` must export:**
```typescript
export const metadata: Metadata = {
  title: 'Garage Door Repair Los Angeles & Orange County | Same-Day Service',
  description: 'Licensed garage door repair and installation in LA and Orange County. Same-day service, best rates. Call now or submit a quick request.',
  alternates: { canonical: 'https://yourdomain.com' },
  openGraph: { ... },
};
```

**`app/sitemap.ts`** — generate a sitemap returning the single landing page URL. Next.js serves it at `/sitemap.xml` automatically. Submit to Google Search Console.

**`app/robots.ts`** — allow all crawlers, point to sitemap. Next.js serves at `/robots.txt`.

**Environment variables required:**
```
RESEND_API_KEY=re_...
COMPANY_EMAIL=owner@garagedoorco.com
```

---

## Confidence Assessment

| Area | Confidence | Source |
|------|------------|--------|
| Next.js 15 App Router | HIGH | Official Next.js docs (version 16.2.4 docs confirmed current as of 2026-04-21) |
| Tailwind CSS v4 + Next.js | HIGH | Official Tailwind framework guide verified |
| Next.js built-in Metadata API | HIGH | Official Next.js docs — `generateMetadata`, `metadata` export documented |
| `next/image` + `next/font` | HIGH | Official Next.js docs — CLS/LCP impact documented |
| Vercel Analytics + Speed Insights | HIGH | Official Vercel docs confirmed `@vercel/analytics` and `@vercel/speed-insights` packages |
| Resend for email | MEDIUM | Known ecosystem standard; official docs inaccessible in this session but SDK/API well-established |
| React Hook Form + Zod | MEDIUM | Industry-standard combination; training data corroborated by ecosystem evidence |
| JSON-LD inline (no schema-dts) | HIGH | Google Search Central documentation pattern; no library needed |
| Google Search Console setup | HIGH | Free Google product, standard practice |

---

## Sources

- Next.js 15 release notes: https://nextjs.org/blog/next-15
- Next.js Metadata API docs: https://nextjs.org/docs/app/getting-started/metadata-and-og-images
- Next.js Route Handlers docs: https://nextjs.org/docs/app/api-reference/file-conventions/route
- Next.js Image optimization: https://nextjs.org/docs/app/getting-started/images
- Next.js Font optimization: https://nextjs.org/docs/app/getting-started/fonts
- Tailwind CSS v4 + Next.js guide: https://tailwindcss.com/docs/installation/framework-guides/nextjs
- Vercel Analytics quickstart: https://vercel.com/docs/analytics/quickstart
