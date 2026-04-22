# Garage Guys Repair — Project Guide

**Domain:** garageguys.repair
**Stack:** Next.js 15 (App Router) · Tailwind CSS v4 · TypeScript · Vercel
**Project:** Conversion-focused landing page for garage door company (LA & Orange County)

## GSD Workflow

This project uses the [Get Shit Done](https://github.com/get-shit-done) planning framework.

Planning docs live in `.planning/`. Start here:
- `.planning/PROJECT.md` — project context and requirements
- `.planning/ROADMAP.md` — 4-phase execution plan
- `.planning/REQUIREMENTS.md` — full v1 requirement list with REQ-IDs
- `.planning/STATE.md` — current project state and active phase

## Execution Commands

```
/gsd-discuss-phase 1   # Discuss and clarify Phase 1 before planning
/gsd-plan-phase 1      # Create execution plan for Phase 1
/gsd-execute-phase 1   # Execute Phase 1 plan
```

## Critical Rules

1. **`app/page.tsx` must NEVER have `'use client'`** — breaks SSR, kills SEO rankings
2. **`LeadForm.tsx` is the ONLY Client Component** — everything else is a Server Component
3. **NAP data lives in `lib/business.ts`** — never hardcode name/phone/address elsewhere
4. **JSON-LD must render in a Server Component** — not via `useEffect` or client-side injection
5. **All phone numbers must be `<a href="tel:...">`** — plain text phone = lost conversions
6. **Production `robots.ts` must allow crawling** — gate on `VERCEL_ENV === 'production'`

## Phase Roadmap

| Phase | Goal | Status |
|-------|------|--------|
| 1 — SEO Foundation | Scaffold + metadata + JSON-LD + sitemap | Not started |
| 2 — Page Sections | Hero, services, trust, mobile UX | Not started |
| 3 — Lead Capture | Form + email + Telegram bot + GA4 | Not started |
| 4 — Performance Gate | LCP < 2.5s, CLS < 0.1, GSC submitted | Not started |
