---
phase: "01-seo-foundation"
plan: "03"
subsystem: "seo-infrastructure"
tags: ["sitemap", "robots", "seo", "next.js", "vercel"]
dependency_graph:
  requires: []
  provides: ["app/sitemap.ts", "app/robots.ts"]
  affects: ["SEO-03"]
tech_stack:
  added: []
  patterns: ["Next.js MetadataRoute convention", "force-dynamic export", "VERCEL_ENV environment gating"]
key_files:
  created:
    - app/sitemap.ts
    - app/robots.ts
  modified: []
decisions:
  - "robots.ts uses export const dynamic = 'force-dynamic' to prevent build-time caching of the VERCEL_ENV gate"
  - "VERCEL_ENV is read inside function body (not module scope) per D-15 and RESEARCH.md Pitfall 3"
  - "sitemap.ts uses Next.js native MetadataRoute.Sitemap — no next-sitemap package needed"
metrics:
  duration: "~5 minutes"
  completed: "2026-04-21"
  tasks_completed: 2
  tasks_total: 2
---

# Phase 1 Plan 03: Sitemap and Robots Summary

Next.js-native sitemap.xml and robots.txt with strict VERCEL_ENV production/staging gate — crawlers blocked on all non-production deployments via `force-dynamic` rendering.

## Tasks Completed

| Task | Name | Commit | Files |
|------|------|--------|-------|
| 1 | Create app/sitemap.ts | 6b9917c | app/sitemap.ts |
| 2 | Create app/robots.ts with VERCEL_ENV production gate | f41527a | app/robots.ts |

## What Was Built

### app/sitemap.ts

Single-URL sitemap for the home page using the Next.js `MetadataRoute.Sitemap` type convention. No external packages — the App Router handles XML format, namespace, and Content-Type header automatically. The build correctly generates `/sitemap.xml` as a static route.

### app/robots.ts

Production-gated robots handler using `export const dynamic = 'force-dynamic'` to ensure `VERCEL_ENV` is evaluated at request time, not cached at build time. The `isProduction` flag is computed inside the function body per RESEARCH.md Pitfall 3 and D-15.

- Non-production (local, preview): `Disallow: /` — blocks all crawlers
- Production (`VERCEL_ENV === 'production'`): `Allow: /` + `Sitemap: https://garageguys.repair/sitemap.xml`

Build verification confirms `/robots.txt` renders as `ƒ` (Dynamic) and `/sitemap.xml` renders as `○` (Static) — both correct.

## Build Verification

```
Route (app)
├ ƒ /robots.txt     — Dynamic (force-dynamic, VERCEL_ENV gated)
└ ○ /sitemap.xml    — Static (single URL, no dynamic data)
```

`npm run build` exits 0 with TypeScript checks passing.

## Deviations from Plan

None — plan executed exactly as written.

## Threat Surface Scan

No new security-relevant surface introduced beyond the plan's threat model. The `/robots.txt` endpoint is read-only and exposes no data. The VERCEL_ENV gate uses strict equality (`=== 'production'`) with no bypass path.

## Self-Check

- [x] app/sitemap.ts exists and exports default function returning MetadataRoute.Sitemap
- [x] app/robots.ts exists with `export const dynamic = 'force-dynamic'`
- [x] VERCEL_ENV read inside function body, not at module scope
- [x] Commits 6b9917c and f41527a exist
- [x] `npm run build` exits 0
