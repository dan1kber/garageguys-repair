---
phase: 01-seo-foundation
plan: "04"
subsystem: infra
tags: [vercel, og-image, redirect, seo, next.js]

# Dependency graph
requires:
  - phase: 01-02
    provides: "app/layout.tsx with metadataBase + og:image meta tag referencing /og-image.png"
  - phase: 01-03
    provides: "app/sitemap.ts + app/robots.ts confirming full SEO infrastructure was in place"
provides:
  - "public/og-image.png — 1200x630 PNG OG image placeholder served by Vercel CDN"
  - "vercel.json — www.garageguys.repair -> https://garageguys.repair 301 redirect"
  - "Phase 1 SEO Foundation fully verified end-to-end (human approval checkpoint passed)"
affects:
  - Phase 2 (page sections inherit the verified SEO scaffold)
  - Phase 4 (performance gate audit starts from this canonical URL baseline)

# Tech tracking
tech-stack:
  added: []
  patterns:
    - "Vercel host-based redirect: source /:path*, has type=host value=www.*, destination= canonical, permanent=true"
    - "Static OG image at /public/og-image.png resolved via metadataBase in layout.tsx"

key-files:
  created:
    - public/og-image.png
    - vercel.json
  modified: []

key-decisions:
  - "OG image is a 1200x630 PNG placeholder (ImageMagick); final design deferred to Phase 2"
  - "vercel.json uses host-based matching (not a wildcard source) to avoid redirect loops"
  - "www redirect uses permanent: true (301) to consolidate link equity on non-www canonical"

patterns-established:
  - "All SEO infrastructure is in Server Components only — no 'use client' in page.tsx or layout.tsx"
  - "NAP data (name/phone/cities) imported from lib/business.ts; never hardcoded in components"
  - "VERCEL_ENV === 'production' gates robots.txt allow/disallow — safe in preview/dev by default"

requirements-completed:
  - SEO-04
  - SEO-05

# Metrics
duration: 20min
completed: 2026-04-21
---

# Phase 1 Plan 04: OG Image + www Redirect + Phase Verification Summary

**1200x630 OG image placeholder and Vercel www-to-non-www 301 redirect completing the Phase 1 SEO infrastructure, verified end-to-end via browser page-source inspection and curl**

## Performance

- **Duration:** ~20 min
- **Started:** 2026-04-21
- **Completed:** 2026-04-21
- **Tasks:** 2 (1 auto + 1 human-verify checkpoint)
- **Files modified:** 2

## Accomplishments

- Created `public/og-image.png` (1200x630) so `og:image` resolves to an absolute URL via `metadataBase` in `app/layout.tsx`
- Created `vercel.json` with a host-based redirect rule sending all `www.garageguys.repair` traffic to `https://garageguys.repair/:path*` with `permanent: true`
- Full Phase 1 end-to-end verification passed: title, description, canonical, og:image (absolute URL), twitter:card, JSON-LD LocalBusiness schema, sitemap.xml, robots.txt VERCEL_ENV gate, and no `'use client'` in page source all confirmed

## Task Commits

Each task was committed atomically:

1. **Task 1: Create OG image placeholder and vercel.json www redirect** - `b77da1d` (feat)
2. **Task 2: Human verification checkpoint** - approved by user (no code commit)

**Plan metadata:** _(this SUMMARY commit)_ (docs: complete plan)

## Files Created/Modified

- `public/og-image.png` — 1200x630 PNG placeholder; resolves `og:image` absolute URL via `metadataBase`
- `vercel.json` — Vercel redirect config: `www.garageguys.repair` → `https://garageguys.repair/:path*` (301 permanent)

## Decisions Made

- Used ImageMagick (`convert`) to generate a 1200x630 dark-blue PNG with "Garage Guys / Garage Door Repair" text; canvas npm package was not available. Final branded OG image is deferred to Phase 2.
- Host-based matching in `vercel.json` (using `has: [{type: "host", value: "www.garageguys.repair"}]`) rather than a wildcard source pattern — prevents redirect loops and is the Vercel-recommended pattern.

## Deviations from Plan

None — plan executed exactly as written. The three fallback options for OG image creation were listed in the plan; Option B (ImageMagick) succeeded on the first attempt.

## Issues Encountered

None.

## User Setup Required

None — no external service configuration required for this plan.

## Next Phase Readiness

Phase 1 SEO Foundation is 100% complete and verified:
- Next.js 15 App Router scaffold with Tailwind v4 (`01-01`)
- `app/layout.tsx` metadata (title, OG, canonical, Twitter card) + `app/page.tsx` JSON-LD LocalBusiness schema (`01-02`)
- `app/sitemap.ts` + `app/robots.ts` with `VERCEL_ENV` gate (`01-03`)
- `public/og-image.png` + `vercel.json` www redirect — this plan (`01-04`)

Phase 2 (Page Sections) can begin immediately. All SEO signals are present on every deploy.

## Self-Check: PASSED

- `public/og-image.png` exists: confirmed (present in repo, committed b77da1d)
- `vercel.json` exists: confirmed (present in repo, committed b77da1d)
- Commit b77da1d exists: confirmed (Task 1 commit)
- Human verification checkpoint: APPROVED by user

---
*Phase: 01-seo-foundation*
*Completed: 2026-04-21*
