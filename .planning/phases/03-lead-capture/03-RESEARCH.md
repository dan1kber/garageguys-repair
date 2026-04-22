# Phase 3: Lead Capture & Notifications — Research

**Researched:** 2026-04-22
**Domain:** React Hook Form + Zod validation, Next.js Route Handlers, Resend email, Telegram Bot API, GA4 via next/script
**Confidence:** HIGH

---

<user_constraints>
## User Constraints (from CONTEXT.md)

### Locked Decisions

- **D-01:** Dropdown order: Emergency/24-7 first, Residential Repair, New Door Installation, Opener Repair/Install, Commercial Service
- **D-02:** Post-submit: replace form card content inline with thank-you message — no redirect, no reload
- **D-03:** Thank-you copy: headline "Thanks! We'll call you back within 1 hour." and sub-line with `tel:` link to `BUSINESS.phoneDisplay`
- **D-04:** Errors shown inline per-field below each input in red; no top-of-form banner
- **D-05:** Phone: US only, 10 digits, strip non-digits. Error: "Please enter a valid US phone number."
- **D-06:** Name: non-empty, 2+ chars. Error: "Please enter your name."
- **D-07:** Service type: required selection (no blank submittable). Error: "Please select a service type."
- **D-08:** Email format: simple HTML with company name header (orange accent), lead details table: Name, Phone, Service Type, Timestamp (US/Pacific)
- **D-09:** Sender from verified Resend domain (e.g. `noreply@garageguys.repair`). Recipient from `COMPANY_EMAIL` env var.
- **D-10:** Subject: "New Lead: [Service Type] — [Name]"
- **D-11:** Telegram message: structured text — `🔔 New Lead` header, Name/Phone/Service/Time fields
- **D-12:** Telegram credentials from `TELEGRAM_BOT_TOKEN` and `TELEGRAM_CHAT_ID` env vars
- **D-13:** GA4 via `next/script` `strategy="afterInteractive"` in `app/layout.tsx`. Measurement ID from `NEXT_PUBLIC_GA4_ID`.
- **D-14:** Conversion event: `gtag('event', 'generate_lead', { service_type: '[value]' })`
- **D-15:** Required env vars: `RESEND_API_KEY`, `COMPANY_EMAIL`, `TELEGRAM_BOT_TOKEN`, `TELEGRAM_CHAT_ID`, `NEXT_PUBLIC_GA4_ID`
- **D-16:** If `RESEND_API_KEY` or `TELEGRAM_BOT_TOKEN` missing at runtime, log error server-side but return success to user; lead data logged

### Claude's Discretion

- Exact react-hook-form + Zod schema structure
- Input field styling (focus ring, border colors using existing design tokens)
- Loading spinner vs. text change for button loading state
- Whether to use `react-hook-form` or native form state management
- Route Handler file location (`app/api/lead/route.ts` or similar)
- Resend email HTML template implementation details

### Deferred Ideas (OUT OF SCOPE)

- None — discussion stayed within phase scope
</user_constraints>

---

<phase_requirements>
## Phase Requirements

| ID | Description | Research Support |
|----|-------------|------------------|
| FORM-01 | Lead form: exactly 3 fields — full name, phone, service type dropdown | react-hook-form register + Zod schema with 3 fields |
| FORM-02 | Form headline: "Get a Free Estimate — We Call You Back Within 1 Hour" | Static JSX in LeadForm component |
| FORM-03 | Submit button: action-oriented label, not "Submit" | Static JSX; "Get a Free Estimate" label per CONTEXT D-03 |
| FORM-04 | Loading state during submission; button disabled to prevent double-submit | `formState.isSubmitting` from react-hook-form |
| FORM-05 | Successful submission replaces form with inline thank-you | `formState.isSubmitSuccessful` or local `useState` drives conditional render |
| FORM-06 | Client-side Zod validation with per-field error messages | `zodResolver` from `@hookform/resolvers/zod` |
| FORM-07 | Server-side Zod validation in Route Handler before processing | `schema.safeParse(body)` in `app/api/lead/route.ts` |
| EMAIL-01 | Company receives email with name, phone, service type | Resend `resend.emails.send()` in Route Handler |
| EMAIL-02 | Sent via Resend from verified company domain | `from: 'noreply@garageguys.repair'` after domain verification |
| EMAIL-03 | SPF, DKIM, DMARC configured on sending domain | DNS records added in Resend dashboard; docs verify required record types |
| NOTIF-01 | Telegram message with name, phone, service type | `fetch` to `https://api.telegram.org/bot{TOKEN}/sendMessage` |
| ANALYTICS-01 | GA4 via `next/script` `strategy="afterInteractive"` | Two `<Script>` tags in `app/layout.tsx` |
| ANALYTICS-02 | Form submission tracked as GA4 conversion event | `window.gtag('event', 'generate_lead', ...)` called after successful submit |
</phase_requirements>

---

## Summary

Phase 3 wires three notification outputs to a single Route Handler triggered by a validated lead form submission. The form (`LeadForm.tsx`) is the project's only Client Component and replaces the static placeholder `<div>` already in `HeroSection.tsx` (line 52). The Route Handler (`app/api/lead/route.ts`) receives validated JSON, then fires Resend email + Telegram bot message in parallel. GA4 conversion tracking fires client-side after the Route Handler returns success.

The entire validation contract is expressed once as a shared Zod schema — the same schema runs client-side via `zodResolver` (react-hook-form) and server-side in the Route Handler via `schema.safeParse()`. This eliminates drift between client and server validation. The phone field uses Zod `.transform()` to strip non-digits before validation, matching D-05.

GA4 is loaded via two raw `<Script>` tags in `app/layout.tsx` using `strategy="afterInteractive"`. While Next.js now recommends `@next/third-parties/google` for the `GoogleAnalytics` component, D-13 locks the approach to raw `next/script` — the raw approach works correctly and is fully supported.

**Primary recommendation:** Build in this order: (1) shared Zod schema in `lib/lead-schema.ts`, (2) Route Handler with Resend + Telegram, (3) `LeadForm.tsx` client component, (4) GA4 `<Script>` tags in layout. Each step is independently testable.

---

## Architectural Responsibility Map

| Capability | Primary Tier | Secondary Tier | Rationale |
|------------|-------------|----------------|-----------|
| Form rendering + client validation | Browser (Client Component) | — | Requires `useState`, `useForm`, interactive DOM |
| Lead data processing + email | API / Backend (Route Handler) | — | Server secrets; Resend SDK must not run in browser |
| Telegram notification | API / Backend (Route Handler) | — | Server secrets; `TELEGRAM_BOT_TOKEN` must stay server-side |
| GA4 event firing | Browser (Client Component) | — | `window.gtag` is a browser API; called after fetch resolves |
| GA4 script loading | Frontend Server (layout.tsx) | — | `next/script` renders in Server Component layout; hydrates client-side |
| Server-side validation | API / Backend (Route Handler) | — | Defense-in-depth; validates body before touching external services |

---

## Standard Stack

### Core

| Library | Version | Purpose | Why Standard |
|---------|---------|---------|--------------|
| react-hook-form | 7.73.1 | Form state, submission, loading flags | Minimal re-renders; `isSubmitting` + `isSubmitSuccessful` built-in |
| zod | 4.3.6 | Schema validation, type inference | TypeScript-first; `.transform()` for phone normalization; same schema on client and server |
| @hookform/resolvers | 5.2.2 | Bridge between Zod and react-hook-form | Official companion; `zodResolver` adapter |
| resend | 6.12.2 | Transactional email via verified domain | Best-in-class DX for Next.js; simple SDK; locked decision |
| next/script | (built-in, Next.js 16.2.4) | Load GA4 gtag.js after page hydration | `strategy="afterInteractive"` defers load; locked decision |

All versions verified against npm registry on 2026-04-22. [VERIFIED: npm registry]

### Supporting

| Library | Version | Purpose | When to Use |
|---------|---------|---------|-------------|
| @next/third-parties | 16.2.4 | `GoogleAnalytics` wrapper component | NOT used — D-13 locks to raw `next/script`. Available if constraint is relaxed. |

### Alternatives Considered

| Instead of | Could Use | Tradeoff |
|------------|-----------|----------|
| Raw `next/script` for GA4 | `@next/third-parties/google` `GoogleAnalytics` | Third-parties wrapper is now the official Next.js recommendation; however D-13 locks the raw approach |
| Inline HTML string email | `@react-email/components` | React Email gives preview tooling + component model; overkill for a 3-field lead notification |
| `fetch` for Telegram | Official Telegram SDK | No official Node.js SDK; plain `fetch` is idiomatic and well-documented |

**Installation (new dependencies only):**
```bash
npm install react-hook-form @hookform/resolvers zod resend
```

---

## Architecture Patterns

### System Architecture Diagram

```
Browser (LeadForm.tsx — Client Component)
  │
  │  useForm + zodResolver
  │  [client-side validation]
  │
  │  POST /api/lead  {name, phone, serviceType}
  ▼
app/api/lead/route.ts  (Route Handler — Server)
  │
  ├── schema.safeParse(body)  ← server-side validation
  │
  ├── resend.emails.send(...)  ──→  Resend API  ──→  COMPANY_EMAIL inbox
  │
  └── fetch(Telegram sendMessage)  ──→  Telegram Bot API  ──→  phone notification
  │
  └── Response.json({ ok: true })
  │
  ▼
Browser (LeadForm.tsx)
  │
  ├── render thank-you state (FORM-05)
  │
  └── window.gtag('event', 'generate_lead', ...)  ──→  GA4 property

app/layout.tsx (Server Component)
  │
  └── <Script strategy="afterInteractive"> gtag.js  ──→  window.gtag available
```

### Recommended Project Structure

```
app/
├── api/
│   └── lead/
│       └── route.ts        # POST handler: validate → email + Telegram
├── layout.tsx              # GA4 <Script> tags added here
└── page.tsx                # (unchanged; imports LeadForm via HeroSection)
components/
└── LeadForm.tsx            # 'use client' — the ONLY client component
lib/
├── business.ts             # (existing) phone + name constants
└── lead-schema.ts          # Shared Zod schema — imported by both LeadForm and route.ts
```

### Pattern 1: Shared Zod Schema

**What:** Define the validation schema once in `lib/lead-schema.ts`; import it in both `LeadForm.tsx` (client) and `app/api/lead/route.ts` (server).

**When to use:** Whenever the same data contract must be enforced on both sides without duplication.

```typescript
// lib/lead-schema.ts
// Source: https://context7.com/colinhacks/zod/llms.txt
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

export type LeadFormValues = z.input<typeof leadSchema>
export type LeadData = z.output<typeof leadSchema>
```

### Pattern 2: react-hook-form + zodResolver in Client Component

**What:** Wire Zod schema into react-hook-form; use `formState.isSubmitting` for loading state and local `useState` for success/error state.

**When to use:** Client Component forms needing per-field error display and async submission state.

```typescript
// components/LeadForm.tsx
// Source: https://context7.com/react-hook-form/react-hook-form/llms.txt
'use client'
import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { leadSchema, type LeadFormValues, SERVICE_OPTIONS } from '@/lib/lead-schema'
import { BUSINESS } from '@/lib/business'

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
      // Fire GA4 conversion event (ANALYTICS-02)
      window.gtag?.('event', 'generate_lead', { service_type: data.serviceType })
      setSubmitted(true)
    } catch {
      setServerError('Something went wrong. Please call us directly.')
    }
  }

  if (submitted) {
    return (
      <div>
        <p>Thanks! We'll call you back within 1 hour.</p>
        <p>Need us sooner? <a href={`tel:${BUSINESS.phone}`}>{BUSINESS.phoneDisplay}</a></p>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      {/* name, phone, serviceType fields with errors */}
      <button type="submit" disabled={isSubmitting}>
        {isSubmitting ? 'Sending…' : 'Get a Free Estimate'}
      </button>
      {serverError && <p>{serverError}</p>}
    </form>
  )
}
```

### Pattern 3: Route Handler — Validate + Parallel Notifications

**What:** Parse JSON body, run server-side Zod validation, then fire Resend email and Telegram message using `Promise.allSettled` so one failure does not block the other.

**When to use:** Any multi-output notification endpoint where partial failure is acceptable (D-16).

```typescript
// app/api/lead/route.ts
// Source: https://context7.com/websites/resend/llms.txt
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

  await Promise.allSettled([
    // EMAIL notification
    resend.emails.send({
      from: 'Garage Guys <noreply@garageguys.repair>',
      to: [process.env.COMPANY_EMAIL!],
      subject: `New Lead: ${serviceType} — ${name}`,
      html: buildEmailHtml({ name, phone, serviceType, timestamp }),
    }).catch((err) => console.error('[resend]', err)),

    // TELEGRAM notification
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

### Pattern 4: GA4 Script Tags in layout.tsx

**What:** Add two `<Script>` elements — one to load `gtag.js`, one inline init — to `app/layout.tsx` using `strategy="afterInteractive"`. This makes `window.gtag` available globally before any user interaction.

**When to use:** Single-page apps where GA4 must be available for event tracking from any component.

```typescript
// app/layout.tsx additions
// Source: https://github.com/vercel/next.js/blob/canary/docs/01-app/03-api-reference/02-components/script.mdx
import Script from 'next/script'

// Inside <body> before closing tag:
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
```

**Note:** `NEXT_PUBLIC_GA4_ID` is the correct env var name prefix — it is safe to expose in the browser. [VERIFIED: Next.js docs on public env vars]

### Anti-Patterns to Avoid

- **`'use client'` on anything except `LeadForm.tsx`:** CLAUDE.md critical rule. HeroSection must remain a Server Component.
- **Calling Resend SDK or `process.env.RESEND_API_KEY` from client code:** These are server-only. Route Handler is the only correct location.
- **`window.gtag()` in a Server Component:** `window` does not exist on the server. Always call inside the Client Component's submit handler.
- **Hardcoding phone number in thank-you message:** Must use `BUSINESS.phone` and `BUSINESS.phoneDisplay` from `lib/business.ts` (CLAUDE.md rule).
- **Using `isSubmitSuccessful` from formState for thank-you screen:** `isSubmitSuccessful` resets on re-render in some react-hook-form versions; using local `useState(false)` is more reliable for persistent UI state.
- **Sequentially awaiting Resend then Telegram:** Use `Promise.allSettled` so a Resend failure does not delay Telegram and vice versa.

---

## Don't Hand-Roll

| Problem | Don't Build | Use Instead | Why |
|---------|-------------|-------------|-----|
| Phone number normalization | Custom regex stripping logic | Zod `.transform()` + `.pipe()` | Handles parentheses, dashes, spaces, country codes in one composable step |
| Client-server schema sync | Duplicate validation logic | Shared `lib/lead-schema.ts` imported by both | Drift between client/server is a common source of bypass vulnerabilities |
| Form loading/error state | `useState` for every flag | `formState.isSubmitting` from react-hook-form | Built-in; prevents double-submit automatically |
| HTML email template | Custom `<table>` layout | Inline HTML string with design tokens | Simple enough; `@react-email` would be overkill for 4 fields |

**Key insight:** The shared Zod schema is the single source of truth for the data contract. Any hand-rolled duplication between client and server validation is a maintenance hazard.

---

## Common Pitfalls

### Pitfall 1: `window.gtag` Undefined Race

**What goes wrong:** `window.gtag?.('event', ...)` fires before the GA4 `afterInteractive` script has run, especially on fast connections where the form submits very quickly after page load.

**Why it happens:** `strategy="afterInteractive"` loads after hydration, not instantly. The form may be interactive before `gtag` is defined.

**How to avoid:** Always use optional chaining `window.gtag?.()` — not `window.gtag()`. If `gtag` is undefined, the event silently drops rather than throwing a runtime error. For production, GA4 script loads reliably before a user can fill in 3 fields; the optional chain is a safety net.

**Warning signs:** Console error `window.gtag is not a function` during development with fast machine + empty form test.

### Pitfall 2: Phone Schema Transform Requires `.pipe()`

**What goes wrong:** `z.string().transform(stripNonDigits).length(10)` fails with a TypeScript error because `.length()` is a string method, not available after `.transform()` which returns `ZodEffects`.

**Why it happens:** Zod's `.transform()` changes the output type; chaining validators after it requires `.pipe()`.

**How to avoid:** Use `z.string().transform(val => val.replace(/\D/g, '')).pipe(z.string().length(10, '...'))` — the `.pipe()` creates a new schema for the transformed value. [VERIFIED: Context7/zod docs]

### Pitfall 3: Resend `from` Address Must Exactly Match Verified Domain

**What goes wrong:** Email sends fail with a Resend 403 if the `from` domain doesn't match the verified domain in the Resend dashboard.

**Why it happens:** Resend enforces sending domain ownership. Using `noreply@garageguys.repair` requires the `garageguys.repair` domain to be verified with SPF + DKIM records in DNS.

**How to avoid:** Verify the domain in the Resend dashboard first (adds SPF TXT record + DKIM CNAME). EMAIL-03 is a DNS prerequisite; it must complete before Route Handler can send. This is a human action, not a code task.

**Warning signs:** Resend API returns `{ "statusCode": 403, "message": "The from address does not belong to a verified domain." }`

### Pitfall 4: D-16 Graceful Degradation Requires Guarded Env Checks

**What goes wrong:** If `RESEND_API_KEY` is undefined, `new Resend(undefined)` does not immediately throw — it throws at call time. Without a guard, an unhandled rejection reaches the Route Handler and returns 500, breaking the form UX.

**Why it happens:** The Resend SDK doesn't validate the key at initialization.

**How to avoid:** Wrap each notification call in a `try/catch` (or use `.catch()` on the promise). Log `[resend] RESEND_API_KEY not set` server-side. The Route Handler returns `{ ok: true }` regardless — lead is still logged.

### Pitfall 5: Telegram `chat_id` Confusion (User ID vs Channel ID)

**What goes wrong:** Messages fail to send with `{ ok: false, error_code: 400, description: "Bad Request: chat not found" }`.

**Why it happens:** `TELEGRAM_CHAT_ID` for a personal chat is a positive integer (e.g., `123456789`); for a channel it starts with `-100` (e.g., `-1001234567890`). The bot must also be an admin of the channel.

**How to avoid:** Get the chat ID from `https://api.telegram.org/bot{TOKEN}/getUpdates` after sending a test message to the bot. Document the correct format in the Vercel env var.

**Warning signs:** The bot is created and token is valid but sends return 400.

### Pitfall 6: `next/script` Inline Script Requires `id` Prop

**What goes wrong:** Next.js throws a warning (or error) for inline `<Script>` without an `id` prop.

**Why it happens:** Inline scripts without IDs can't be deduplicated by Next.js across layouts.

**How to avoid:** Always add `id="ga4-init"` (or any stable string) to the inline init script. [VERIFIED: Next.js docs]

---

## Code Examples

### Zod Phone Schema with Transform + Pipe

```typescript
// Source: https://context7.com/colinhacks/zod/llms.txt
const phoneSchema = z
  .string()
  .transform((val) => val.replace(/\D/g, ''))
  .pipe(z.string().length(10, 'Please enter a valid US phone number.'))
```

### Route Handler — Full POST Pattern

```typescript
// Source: https://context7.com/websites/resend/llms.txt + Next.js docs
export async function POST(request: Request) {
  const body = await request.json()
  const parsed = leadSchema.safeParse(body)
  if (!parsed.success) {
    return Response.json({ error: 'Invalid input' }, { status: 400 })
  }
  // ... send notifications
  return Response.json({ ok: true })
}
```

### Resend Email Send

```typescript
// Source: https://context7.com/websites/resend/llms.txt
const { data, error } = await resend.emails.send({
  from: 'Garage Guys <noreply@garageguys.repair>',
  to: [process.env.COMPANY_EMAIL!],
  subject: `New Lead: ${serviceType} — ${name}`,
  html: `<strong>...</strong>`,
})
if (error) console.error('[resend]', error)
```

### Telegram sendMessage via fetch

```typescript
// Source: https://core.telegram.org/bots/api (verified pattern)
await fetch(`https://api.telegram.org/bot${process.env.TELEGRAM_BOT_TOKEN}/sendMessage`, {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    chat_id: process.env.TELEGRAM_CHAT_ID,
    text: `🔔 New Lead\n\nName: ${name}\nPhone: ${phone}\nService: ${serviceType}\nTime: ${timestamp}`,
  }),
})
```

### GA4 `generate_lead` Event

```typescript
// Source: GA4 recommended events — https://developers.google.com/analytics/devguides/collection/ga4/reference/events#generate_lead
// Called in LeadForm.tsx after successful fetch('/api/lead')
window.gtag?.('event', 'generate_lead', { service_type: data.serviceType })
```

---

## State of the Art

| Old Approach | Current Approach | When Changed | Impact |
|--------------|------------------|--------------|--------|
| Raw `gtag.js` script in `_document.tsx` | `next/script` `strategy="afterInteractive"` in layout | Next.js 11 | Non-blocking; avoids render-blocking scripts |
| `next/script` raw for GA4 | `@next/third-parties/google` `GoogleAnalytics` component | Next.js 14 | D-13 locks to raw approach; both work correctly |
| Sequential `await` for multi-notification | `Promise.allSettled` | Node.js 12.9+ | Partial failures don't block other notifications |
| Manual validation duplication | Shared Zod schema imported by client + server | Zod v3+ | Single source of truth for data contracts |

**Deprecated/outdated:**
- `pages/api/` route files: This project uses App Router; use `app/api/lead/route.ts` instead.
- `formState.isSubmitSuccessful` for persistent success state: Reliable for simple cases, but local `useState` is more predictable for replacing form content with a thank-you view.

---

## Environment Availability

| Dependency | Required By | Available | Version | Fallback |
|------------|------------|-----------|---------|----------|
| Node.js | Route Handler, npm install | ✓ | v20.20.2 | — |
| npm | Package installation | ✓ | 10.8.2 | — |
| Resend domain verification | EMAIL-02, EMAIL-03 | — (human action) | N/A | None — must be done before first send |
| Telegram bot + chat ID | NOTIF-01 | — (human action) | N/A | None — bot must exist and be admin of target chat |
| `NEXT_PUBLIC_GA4_ID` env var | ANALYTICS-01 | — (must be set in Vercel) | N/A | GA4 events silently drop without it |

**Missing dependencies with no fallback:**
- Resend domain DNS verification (`garageguys.repair` SPF + DKIM) — must be completed before Route Handler can send from that domain. This is a human action in the Resend dashboard + DNS provider. The plan should include a task to document the required DNS records.
- Telegram bot creation + `TELEGRAM_CHAT_ID` retrieval — bot must be created via BotFather, added to the target chat, and chat ID extracted via `getUpdates`.

**Missing dependencies with fallback:**
- All five env vars absent locally — use `.env.local` for development; Resend provides a test sandbox and Telegram works immediately once bot is created.

---

## Assumptions Log

| # | Claim | Section | Risk if Wrong |
|---|-------|---------|---------------|
| A1 | `window.gtag` is available globally after the GA4 `next/script` tag renders | Code Examples / Pitfall 1 | `window.gtag` call throws; optional chain `?.` mitigates |
| A2 | `garageguys.repair` domain is owned and DNS-manageable by the project owner | Pitfall 3 / Environment Availability | Cannot verify domain for Resend; EMAIL-02/03 blocked |
| A3 | The Telegram bot will be created as a personal/channel bot (not a group bot) | Pitfall 5 | `chat_id` format differs; may require re-testing |

---

## Open Questions (RESOLVED)

1. **Resend domain verification timing** (RESOLVED)
   - What we know: DNS changes can take up to 48h to propagate
   - Resolution: Plan 03-01 Task 1 is a blocking Wave 0 human-action checkpoint — executor must verify domain status in Resend dashboard and complete SPF/DKIM/DMARC DNS records before proceeding. EMAIL-01/02/03 testing is gated on this task completing.

2. **Telegram chat type** (RESOLVED)
   - What we know: The owner wants Telegram notifications; bot token and chat ID env vars are planned
   - Resolution: Plan 03-01 Task 2 documents all three `chat_id` formats (personal chat: positive integer, group: negative integer, channel: `@channelusername`). The `getUpdates` API endpoint surfaces the correct value. The Route Handler implementation works identically regardless of chat type.

---

## Project Constraints (from CLAUDE.md)

| Directive | Impact on Phase 3 |
|-----------|-------------------|
| `app/page.tsx` must NEVER have `'use client'` | Not affected — LeadForm is imported as a Server Component boundary |
| `LeadForm.tsx` is the ONLY Client Component | All new files except `LeadForm.tsx` must be Server Components or pure modules |
| NAP data lives in `lib/business.ts` | Thank-you message `tel:` link must use `BUSINESS.phone` + `BUSINESS.phoneDisplay` |
| JSON-LD must render in Server Component | Not affected — no new JSON-LD in Phase 3 |
| All phone numbers must be `<a href="tel:...">` | Thank-you message phone number must be a `tel:` link |
| Production `robots.ts` must allow crawling | Not affected — no robots changes in Phase 3 |

---

## Sources

### Primary (HIGH confidence)
- `/react-hook-form/react-hook-form` (Context7) — `zodResolver` pattern, `formState.isSubmitting`, `isSubmitSuccessful`, `FormState` type
- `/colinhacks/zod` (Context7) — `.transform()`, `.pipe()`, `.string().length()`, schema inference
- `/websites/resend` (Context7) — `resend.emails.send()`, Route Handler pattern, domain verification DNS records
- `/vercel/next.js` (Context7) — Route Handler POST pattern, `request.json()`, `Script` component `afterInteractive`
- `https://nextjs.org/docs/messages/next-script-for-ga` — Official Next.js GA4 script guidance; `@next/third-parties` vs raw approach
- `https://core.telegram.org/bots/api` — Telegram Bot API `sendMessage` endpoint (WebSearch verified)

### Secondary (MEDIUM confidence)
- WebSearch result "GA4 Google Analytics 4 Setup in Next.js App Router" — confirmed pattern matches Context7 Next.js docs

### Tertiary (LOW confidence)
- None

---

## Metadata

**Confidence breakdown:**
- Standard stack: HIGH — all library versions verified against npm registry; patterns verified in Context7
- Architecture: HIGH — patterns match official Next.js and Resend docs; Telegram pattern matches official API docs
- Pitfalls: HIGH (code pitfalls) / MEDIUM (DNS/Telegram setup pitfalls) — code pitfalls verified; DNS/bot setup based on official docs + experience

**Research date:** 2026-04-22
**Valid until:** 2026-05-22 (stable ecosystem; Resend + react-hook-form APIs rarely break)
