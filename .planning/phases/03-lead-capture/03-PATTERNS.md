# Phase 3: Lead Capture & Notifications — Pattern Map

**Mapped:** 2026-04-22
**Files analyzed:** 6
**Analogs found:** 5 / 6

---

## File Classification

| New/Modified File | Role | Data Flow | Closest Analog | Match Quality |
|-------------------|------|-----------|----------------|---------------|
| `components/LeadForm.tsx` | component (Client) | request-response | `components/StickyMobileCTABar.tsx` | partial (tel: pattern, BUSINESS import) |
| `app/api/lead/route.ts` | route handler | request-response | `app/robots.ts` (only server module) | partial (env var access, server-only pattern) |
| `lib/lead-schema.ts` | utility / schema | transform | `lib/business.ts` | partial (pure TS module, export-only, `as const`) |
| `app/layout.tsx` | layout (modify) | — | `app/layout.tsx` itself | exact (self-modification) |
| `components/HeroSection.tsx` | component (modify) | — | `components/HeroSection.tsx` itself | exact (self-modification — slot swap) |
| `.env.local` / `.env.example` | config | — | none | no analog |

---

## Pattern Assignments

### `components/LeadForm.tsx` (component, request-response)

**Analog:** `components/StickyMobileCTABar.tsx` (tel: link + BUSINESS import pattern)
**Note:** This is the ONLY `'use client'` file in the entire project per CLAUDE.md rule 2.

**Imports pattern** — from `StickyMobileCTABar.tsx` lines 1 and the BUSINESS module (adapt with react-hook-form additions):
```typescript
import { BUSINESS } from '@/lib/business'
// NEW for LeadForm — add these:
'use client'
import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { leadSchema, type LeadFormValues, SERVICE_OPTIONS } from '@/lib/lead-schema'
import { BUSINESS } from '@/lib/business'
```

**Tel link pattern** — `StickyMobileCTABar.tsx` lines 11–14 (the canonical tel: link shape used site-wide):
```tsx
<a
  href={`tel:${BUSINESS.phone}`}
  className="..."
>
  {BUSINESS.phoneDisplay}
</a>
```
Use exactly this `href={`tel:${BUSINESS.phone}`}` with `{BUSINESS.phoneDisplay}` as display text in the thank-you state.

**Tailwind design token pattern** — `app/globals.css` lines 1–24, tokens available as Tailwind classes:
```
bg-surface        → #1e293b  (form card background)
bg-accent         → #f97316  (submit button)
text-text-primary → #f8fafc  (labels, heading)
text-text-muted   → #94a3b8  (sub-copy, placeholder text)
border-[#334155]  → used in HeroSection.tsx line 52 for card border
--color-destructive: #ef4444  → use for per-field error text (no utility class — use style or arbitrary Tailwind value text-[#ef4444])
```

**Slot dimensions** — `components/HeroSection.tsx` lines 52–61 (the exact outer wrapper LeadForm slides into):
```tsx
<div className="bg-surface border border-[#334155] rounded-lg p-6 lg:p-8">
  <p className="font-heading text-xl font-bold text-text-primary">
    Get a Free Estimate
  </p>
  <p className="text-sm text-text-muted mt-1">
    We call you back within 1 hour
  </p>
  {/* Phase 3 lead form slots in here */}
</div>
```
LeadForm replaces the entire contents of this `<div>` (the heading, sub-text, and placeholder comment). The outer `<div>` wrapper in HeroSection is removed — LeadForm renders its own card wrapper with the same classes.

**Core form pattern** (react-hook-form + zodResolver + local state):
```typescript
'use client'
// ... imports ...

export default function LeadForm() {
  const [submitted, setSubmitted] = useState(false)
  const [serverError, setServerError] = useState<string | null>(null)

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LeadFormValues>({ resolver: zodResolver(leadSchema) })

  const onSubmit = async (data: LeadFormValues) => {
    setServerError(null)
    try {
      const res = await fetch('/api/lead', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      })
      if (!res.ok) throw new Error('Server error')
      // ANALYTICS-02: GA4 conversion event (optional chain — window.gtag may not be defined yet)
      window.gtag?.('event', 'generate_lead', { service_type: data.serviceType })
      setSubmitted(true)
    } catch {
      setServerError('Something went wrong. Please call us directly.')
    }
  }

  if (submitted) {
    return (
      // thank-you state — inline replace, no redirect (D-02, D-03)
      <div className="bg-surface border border-[#334155] rounded-lg p-6 lg:p-8">
        <p className="font-heading text-xl font-bold text-text-primary">
          Thanks! We&apos;ll call you back within 1 hour.
        </p>
        <p className="text-sm text-text-muted mt-2">
          Need us sooner?{' '}
          <a href={`tel:${BUSINESS.phone}`} className="text-accent underline">
            {BUSINESS.phoneDisplay}
          </a>
        </p>
      </div>
    )
  }

  return (
    <div className="bg-surface border border-[#334155] rounded-lg p-6 lg:p-8">
      <p className="font-heading text-xl font-bold text-text-primary">
        Get a Free Estimate — We Call You Back Within 1 Hour
      </p>
      <form onSubmit={handleSubmit(onSubmit)} className="mt-4 space-y-4" noValidate>
        {/* name, phone, serviceType fields — each with {errors.field && <p>...} */}
        <button type="submit" disabled={isSubmitting} className="w-full bg-accent ...">
          {isSubmitting ? 'Sending…' : 'Get a Free Estimate'}
        </button>
        {serverError && <p className="text-[#ef4444] text-sm">{serverError}</p>}
      </form>
    </div>
  )
}
```

**Per-field error pattern** (D-04 — below each input, in red):
```tsx
<div>
  <label htmlFor="name" className="block text-sm text-text-muted mb-1">Full Name</label>
  <input
    id="name"
    type="text"
    {...register('name')}
    className="w-full bg-base border border-[#334155] rounded px-3 py-2 text-text-primary focus:outline-none focus:ring-2 focus:ring-accent"
  />
  {errors.name && (
    <p className="text-[#ef4444] text-xs mt-1">{errors.name.message}</p>
  )}
</div>
```

---

### `app/api/lead/route.ts` (route handler, request-response)

**Analog:** `app/robots.ts` — only existing server-only module; shares env var access pattern.
**Note:** No existing Route Handler in the codebase — this is the first `app/api/` file. Use RESEARCH.md Pattern 3 as the primary reference.

**Env var access pattern** — from `app/robots.ts` lines 13–14 (server-only env access inside function body):
```typescript
// Read env vars inside the exported function — not at module scope
// (prevents build-time caching of runtime secrets)
const isProduction = process.env.VERCEL_ENV === 'production'
```
Apply the same discipline: read `process.env.RESEND_API_KEY`, `process.env.COMPANY_EMAIL`, `process.env.TELEGRAM_BOT_TOKEN`, `process.env.TELEGRAM_CHAT_ID` inside `POST()`, not at module scope.

**Exception:** `new Resend(process.env.RESEND_API_KEY)` may be instantiated at module scope (Resend SDK convention) — but wrap `resend.emails.send()` in try/catch per D-16.

**Core Route Handler pattern** (server-side validate → parallel notify → return):
```typescript
import { Resend } from 'resend'
import { leadSchema } from '@/lib/lead-schema'

const resend = new Resend(process.env.RESEND_API_KEY)

export async function POST(request: Request) {
  const body = await request.json()
  const parsed = leadSchema.safeParse(body)
  if (!parsed.success) {
    return Response.json({ error: parsed.error.flatten() }, { status: 400 })
  }
  const { name, phone, serviceType } = parsed.data

  const timestamp = new Date().toLocaleString('en-US', { timeZone: 'America/Los_Angeles' })

  // D-16: Promise.allSettled — one failure does not block the other; both logged
  await Promise.allSettled([
    resend.emails.send({
      from: 'Garage Guys <noreply@garageguys.repair>',
      to: [process.env.COMPANY_EMAIL!],
      subject: `New Lead: ${serviceType} — ${name}`,
      html: buildEmailHtml({ name, phone, serviceType, timestamp }),
    }).catch((err) => console.error('[resend]', err)),

    fetch(
      `https://api.telegram.org/bot${process.env.TELEGRAM_BOT_TOKEN}/sendMessage`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          chat_id: process.env.TELEGRAM_CHAT_ID,
          text: `🔔 New Lead\n\nName: ${name}\nPhone: ${phone}\nService: ${serviceType}\nTime: ${timestamp}`,
        }),
      }
    ).catch((err) => console.error('[telegram]', err)),
  ])

  return Response.json({ ok: true })
}
```

**Email HTML helper** (D-08 — simple inline HTML, no external template library):
```typescript
function buildEmailHtml({
  name, phone, serviceType, timestamp,
}: { name: string; phone: string; serviceType: string; timestamp: string }) {
  return `
    <div style="font-family:sans-serif;max-width:480px;margin:0 auto">
      <h2 style="background:#f97316;color:#fff;padding:12px 16px;margin:0;border-radius:4px 4px 0 0">
        Garage Guys — New Lead
      </h2>
      <table style="width:100%;border-collapse:collapse;border:1px solid #e2e8f0;border-top:none">
        <tr><td style="padding:10px 16px;font-weight:bold;width:40%">Name</td><td style="padding:10px 16px">${name}</td></tr>
        <tr style="background:#f8fafc"><td style="padding:10px 16px;font-weight:bold">Phone</td><td style="padding:10px 16px">${phone}</td></tr>
        <tr><td style="padding:10px 16px;font-weight:bold">Service</td><td style="padding:10px 16px">${serviceType}</td></tr>
        <tr style="background:#f8fafc"><td style="padding:10px 16px;font-weight:bold">Time</td><td style="padding:10px 16px">${timestamp}</td></tr>
      </table>
    </div>
  `
}
```

---

### `lib/lead-schema.ts` (utility/schema, transform)

**Analog:** `lib/business.ts` — pure TypeScript module, no framework imports, export-only, `as const` for literal narrowing.

**Module structure pattern** — from `lib/business.ts` lines 1–7:
```typescript
// lib/business.ts — pure export module, no side effects
// Comment block explaining purpose and the constraint it enforces

export const BUSINESS = { ... } as const

export const ALL_SERVICE_CITIES = [...] as const
```
Follow same convention: opening comment block explaining purpose, then named exports only (no default export), `as const` for the options array.

**Full schema module:**
```typescript
// lib/lead-schema.ts
// Shared Zod validation schema — imported by both LeadForm.tsx (client) and app/api/lead/route.ts (server)
// Single source of truth for the form data contract; never duplicate this logic
import { z } from 'zod'

export const SERVICE_OPTIONS = [
  'Emergency / 24-7',
  'Residential Repair',
  'New Door Installation',
  'Opener Repair / Install',
  'Commercial Service',
] as const

export const leadSchema = z.object({
  name: z.string().min(2, 'Please enter your name.').trim(),
  phone: z
    .string()
    .transform((val) => val.replace(/\D/g, ''))
    .pipe(
      z.string().length(10, 'Please enter a valid US phone number.')
    ),
  serviceType: z.enum(SERVICE_OPTIONS, {
    errorMap: () => ({ message: 'Please select a service type.' }),
  }),
})

export type LeadFormValues = z.input<typeof leadSchema>   // raw user input type
export type LeadData = z.output<typeof leadSchema>        // normalized output type
```
**Critical:** `.pipe()` is required after `.transform()` — `ZodEffects` does not expose `.length()`. See RESEARCH.md Pitfall 2.

---

### `app/layout.tsx` (layout, modify — add GA4 Script)

**Analog:** `app/layout.tsx` itself (self-modification).

**Current structure** — `app/layout.tsx` lines 1–55. The GA4 block inserts:
1. `import Script from 'next/script'` at the top (line 3, after existing imports)
2. Two `<Script>` elements inside `<body>`, before the closing `</body>` tag

**GA4 Script pattern** (D-13, ANALYTICS-01) — add after `{children}` inside `<body>`:
```tsx
import Script from 'next/script'

// Inside RootLayout return, after {children}:
<body>
  {children}
  <Script
    src={`https://www.googletagmanager.com/gtag/js?id=${process.env.NEXT_PUBLIC_GA4_ID}`}
    strategy="afterInteractive"
  />
  <Script id="ga4-init" strategy="afterInteractive">
    {`
      window.dataLayer = window.dataLayer || [];
      function gtag(){dataLayer.push(arguments);}
      gtag('js', new Date());
      gtag('config', '${process.env.NEXT_PUBLIC_GA4_ID}');
    `}
  </Script>
</body>
```
**Critical:** The inline `<Script>` MUST have `id="ga4-init"` — Next.js throws a warning for inline scripts without IDs (RESEARCH.md Pitfall 6).

**Existing font import pattern** — `app/layout.tsx` lines 1–15 (preserve unchanged — Script import slots in after line 3):
```typescript
import type { Metadata } from 'next'
import { Roboto, Roboto_Condensed } from 'next/font/google'
import './globals.css'
// ADD: import Script from 'next/script'
```

---

### `components/HeroSection.tsx` (component, modify — slot swap)

**Analog:** `components/HeroSection.tsx` itself (self-modification).

**Slot to replace** — `components/HeroSection.tsx` lines 51–61 (the entire right-column `<div>` becomes `<LeadForm />`):
```tsx
// BEFORE (lines 50–61):
{/* Right column: Phase 2 static form placeholder
    Phase 3 replaces this <div> with <LeadForm /> — keep this slot's dimensions */}
<div className="bg-surface border border-[#334155] rounded-lg p-6 lg:p-8">
  <p className="font-heading text-xl font-bold text-text-primary">
    Get a Free Estimate
  </p>
  <p className="text-sm text-text-muted mt-1">
    We call you back within 1 hour
  </p>
  {/* Phase 3 lead form slots in here */}
</div>

// AFTER (replace the entire block above with):
<LeadForm />
```

**Import to add** at top of `HeroSection.tsx` (after the existing `import Image from 'next/image'` line):
```typescript
import LeadForm from './LeadForm'
```

**Critical:** `HeroSection.tsx` must remain a Server Component — NO `'use client'` added. The `LeadForm` import is fine; Next.js handles the Server→Client component boundary automatically when a Server Component renders a Client Component.

---

### `.env.local` / `.env.example` (config, no analog)

No existing `.env.local` or `.env.example` in the codebase. Create both.

**`.env.example`** (committed to repo — safe placeholder values only):
```bash
# Lead Capture — Phase 3
# Copy to .env.local and fill in real values

# Resend
RESEND_API_KEY=re_...
COMPANY_EMAIL=owner@example.com

# Telegram
TELEGRAM_BOT_TOKEN=123456789:AAF...
TELEGRAM_CHAT_ID=123456789

# GA4 (public — safe to expose)
NEXT_PUBLIC_GA4_ID=G-XXXXXXXXXX
```

**`.env.local`** (gitignored — real credentials):
Same keys as `.env.example` with real values filled in. Verify `.gitignore` excludes `.env.local` (Next.js default scaffolding includes this).

---

## Shared Patterns

### BUSINESS Import (tel: link)
**Source:** `components/StickyMobileCTABar.tsx` line 1, lines 11–14
**Apply to:** `components/LeadForm.tsx` thank-you state
```typescript
import { BUSINESS } from '@/lib/business'
// Usage:
<a href={`tel:${BUSINESS.phone}`}>{BUSINESS.phoneDisplay}</a>
```
Never hardcode the phone number. Always destructure from `BUSINESS`.

### Tailwind Design Tokens
**Source:** `app/globals.css` lines 1–24
**Apply to:** `components/LeadForm.tsx` (all styled elements)

| Token | Class | Use |
|-------|-------|-----|
| `#1e293b` | `bg-surface` | form card, input backgrounds |
| `#f97316` | `bg-accent` / `text-accent` | submit button, focus rings |
| `#f8fafc` | `text-text-primary` | labels, heading text |
| `#94a3b8` | `text-text-muted` | sub-copy, helper text |
| `#334155` | `border-[#334155]` | card border, input borders |
| `#ef4444` | `text-[#ef4444]` | field error messages (no utility class — use arbitrary value) |

### Server Component Guard
**Source:** All existing components (e.g. `HeroSection.tsx` line 2, `StickyMobileCTABar.tsx` line 2)
**Apply to:** Every file except `components/LeadForm.tsx`
```typescript
// Server Component — no 'use client'
```
Add this comment at the top of every non-LeadForm file. It is a code review signal — reviewers will catch any accidental `'use client'` added in future.

### Env Var Pattern (server-side, runtime)
**Source:** `app/robots.ts` lines 13–14
**Apply to:** `app/api/lead/route.ts`
```typescript
// Read env vars inside the exported function body, not at module scope.
// This ensures Next.js cannot cache the value at build time.
const value = process.env.SOME_VAR
```
Exception: the `resend` SDK instance can be at module scope — but keep all `process.env` reads that conditionally affect behavior inside the function.

---

## No Analog Found

| File | Role | Data Flow | Reason |
|------|------|-----------|--------|
| `.env.local` / `.env.example` | config | — | No env files exist; first time adding secrets to project |

---

## Metadata

**Analog search scope:** `components/`, `app/`, `lib/`
**Files scanned:** 9 source files (all project source files — small codebase)
**Pattern extraction date:** 2026-04-22
