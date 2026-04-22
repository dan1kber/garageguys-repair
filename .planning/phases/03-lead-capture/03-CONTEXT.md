# Phase 3: Lead Capture & Notifications - Context

**Gathered:** 2026-04-22
**Status:** Ready for planning

<domain>
## Phase Boundary

Implement the lead capture form (replacing the Phase 2 placeholder card in HeroSection), a Next.js Route Handler that processes submissions, and three notification outputs: Resend email to the company, Telegram bot message, and GA4 conversion event. No new visible sections — this phase wires the form slot that already exists in the DOM.

</domain>

<decisions>
## Implementation Decisions

### Form: Service Type Options

- **D-01:** Dropdown options (in this order):
  1. Emergency / 24-7 (first — highest urgency = highest conversion intent)
  2. Residential Repair
  3. New Door Installation
  4. Opener Repair / Install
  5. Commercial Service

  Emergency goes first because those visitors have the highest intent and should reach it immediately.

### Form: Post-Submit State

- **D-02:** On successful submission, replace the form card content inline with a thank-you message — no redirect, no page reload. The visitor stays on the landing page.
- **D-03:** Thank-you message copy:
  - Headline: "Thanks! We'll call you back within 1 hour."
  - Sub-line: "Need us sooner? Call [BUSINESS.phoneDisplay]" — phone as a `tel:` link.

### Form: Validation & Error UX

- **D-04:** Errors shown inline per-field, directly below each input, in red — standard Zod + react-hook-form pattern. No top-of-form banner.
- **D-05:** Phone validation: US only, 10 digits. Strip non-digits, require exactly 10. Error message: "Please enter a valid US phone number." Accepts any common US format (parens, dashes, plain digits).
- **D-06:** Name validation: non-empty, 2+ characters. Error: "Please enter your name."
- **D-07:** Service type: required selection (no blank/placeholder option submittable). Error: "Please select a service type."

### Notifications: Email

- **D-08:** Email format: simple HTML — company name header with orange accent, lead details in a readable table: Name, Phone, Service Type, Timestamp (US/Pacific). Clean, scannable before calling back.
- **D-09:** Sender: from a verified Resend domain (e.g. `noreply@garageguys.repair`). Recipient: company owner email (from env var `COMPANY_EMAIL`).
- **D-10:** Subject line: "New Lead: [Service Type] — [Name]" — gives the owner instant context in inbox preview.

### Notifications: Telegram

- **D-11:** Telegram message format (concise structured):
  ```
  🔔 New Lead

  Name: [name]
  Phone: [phone]
  Service: [service type]
  Time: [timestamp Pacific]
  ```
- **D-12:** Telegram credentials from env vars: `TELEGRAM_BOT_TOKEN` and `TELEGRAM_CHAT_ID`.

### Analytics: GA4

- **D-13:** GA4 loaded via `next/script` with `strategy="afterInteractive"` in `app/layout.tsx` (pre-roadmap decision — locked). Measurement ID from env var `NEXT_PUBLIC_GA4_ID`.
- **D-14:** Conversion event on successful submission: `gtag('event', 'generate_lead', { service_type: '[value]' })`. Event name `generate_lead` is GA4's standard recommended event for lead forms — maps directly to Google Ads conversion tracking without custom setup.

### Environment Variables

- **D-15:** Required env vars (all must be present in Vercel project settings):
  - `RESEND_API_KEY` — Resend API key for email
  - `COMPANY_EMAIL` — recipient email address for lead notifications
  - `TELEGRAM_BOT_TOKEN` — Telegram Bot API token
  - `TELEGRAM_CHAT_ID` — Telegram chat/channel ID to send messages to
  - `NEXT_PUBLIC_GA4_ID` — GA4 Measurement ID (public, safe to expose)
- **D-16:** If `RESEND_API_KEY` or `TELEGRAM_BOT_TOKEN` are missing at runtime, the Route Handler logs the error server-side but returns success to the user (don't break the form UX because of a missing notification credential). The lead data itself is logged.

### Claude's Discretion

- Exact react-hook-form + Zod schema structure
- Input field styling (focus ring, border colors using existing design tokens)
- Loading spinner vs. text change for button loading state
- Whether to use `react-hook-form` or native form state management
- Route Handler file location (`app/api/lead/route.ts` or similar)
- Resend email HTML template implementation details

</decisions>

<canonical_refs>
## Canonical References

**Downstream agents MUST read these before planning or implementing.**

### Project Core
- `.planning/PROJECT.md` — project vision, constraints, conversion model
- `.planning/REQUIREMENTS.md` — FORM-01–07, EMAIL-01–03, NOTIF-01, ANALYTICS-01–02

### Phase 2 Output (integration points)
- `.planning/phases/02-page-sections/02-CONTEXT.md` — design tokens, form slot dimensions (D-06 hero layout)
- `components/HeroSection.tsx` — contains the placeholder `<div>` that LeadForm replaces

### Business Data
- `lib/business.ts` — BUSINESS.phone, BUSINESS.phoneDisplay for thank-you message

### Stack Docs
- No external ADRs — stack decisions (Resend, GA4 via next/script) are pre-roadmap locked decisions in STATE.md

</canonical_refs>

<code_context>
## Existing Code Insights

### Reusable Assets
- `lib/business.ts` — `BUSINESS.phoneDisplay` used in thank-you message tel: link
- `app/globals.css` — design tokens: `--color-accent: #f97316`, `--color-surface: #1e293b`, `--color-text-primary`, `--color-text-muted` — use these in form inputs and error states
- `app/layout.tsx` — GA4 `next/script` block goes here (alongside existing Roboto fonts)

### Established Patterns
- Server Components only rule — `LeadForm.tsx` is the ONLY Client Component in the entire project (per CLAUDE.md critical rule)
- All other components are Server Components; the form is the exception because it needs `useState` + `useForm`
- `lib/business.ts` is the single source of truth — phone number in thank-you message must come from `BUSINESS.phoneDisplay`, never hardcoded

### Integration Points
- `components/HeroSection.tsx:232` — the placeholder `<div className="bg-surface border border-[#334155] rounded-lg p-6 lg:p-8">` is the exact slot LeadForm replaces
- Route Handler: `app/api/lead/route.ts` (new file) — POST endpoint; processes submission, sends email + Telegram
- `app/layout.tsx` — GA4 `<Script>` tag goes here, loaded once for the whole page

</code_context>

<specifics>
## Specific Ideas

- Thank-you phone link must use `href={`tel:${BUSINESS.phone}`}` with `BUSINESS.phoneDisplay` as display text — consistent with how StickyMobileCTABar.tsx does it
- `generate_lead` GA4 event maps to Google Ads without custom conversion setup — this is intentional
- Emergency option first in dropdown is a deliberate conversion optimization, not an oversight

</specifics>

<deferred>
## Deferred Ideas

- None — discussion stayed within phase scope

</deferred>

---

*Phase: 03-lead-capture*
*Context gathered: 2026-04-22*
