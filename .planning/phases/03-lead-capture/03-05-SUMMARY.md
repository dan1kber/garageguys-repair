---
phase: 03-lead-capture
plan: "05"
subsystem: analytics
tags: [ga4, next-script, layout, analytics]
dependency_graph:
  requires: ["03-02"]
  provides: ["window.gtag global", "GA4 script loading"]
  affects: ["LeadForm.tsx generate_lead event (03-04)"]
tech_stack:
  added: []
  patterns: ["next/script afterInteractive", "NEXT_PUBLIC_ env var pattern"]
key_files:
  modified:
    - app/layout.tsx
decisions:
  - "strategy='afterInteractive' — loads GA4 after hydration, not blocking render (D-13)"
  - "NEXT_PUBLIC_GA4_ID prefix required — exposes Measurement ID to browser bundle for gtag.js (D-15)"
  - "id='ga4-init' required on inline Script — Next.js warns without it (Pitfall 6)"
metrics:
  duration: "5m"
  completed: "2026-04-22"
  tasks_completed: 1
  tasks_total: 1
  files_modified: 1
---

# Phase 3 Plan 05: GA4 Script Loading Summary

GA4 script tags added to app/layout.tsx using next/script with strategy="afterInteractive". Makes window.gtag available globally after hydration so LeadForm.tsx can fire generate_lead conversion events.

## Tasks Completed

| Task | Name | Commit | Files |
|------|------|--------|-------|
| 1 | Add GA4 Script tags to app/layout.tsx | ea7b427 | app/layout.tsx |

## Changes Made

**app/layout.tsx** — Two surgical additions only:

1. Added `import Script from 'next/script'` after the globals.css import.
2. Added two `<Script>` tags inside `<body>` after `{children}`:
   - Loader: fetches `gtag.js` from googletagmanager.com with `NEXT_PUBLIC_GA4_ID`
   - Init: inline script with `id="ga4-init"` that initializes `window.dataLayer` and calls `gtag('config', ...)`

All existing content (font declarations, metadata export, html/body structure, className attributes) is unchanged.

## Verification Results

- `afterInteractive` count: 2 (one per Script tag) — PASS
- `NEXT_PUBLIC_GA4_ID` count: 2 (one per Script tag) — PASS
- `id="ga4-init"` present — PASS
- `googletagmanager.com/gtag/js` present — PASS
- `window.dataLayer` present — PASS
- `function gtag` present — PASS
- `Roboto` font wiring intact — PASS
- No `use client` in layout.tsx — PASS
- TypeScript: no errors — PASS

## Deviations from Plan

None — plan executed exactly as written.

## Known Stubs

None — GA4 will load as soon as `NEXT_PUBLIC_GA4_ID` is set in `.env.local`. The env var itself is not stubbed; it simply has no value until the operator adds one.

## Threat Flags

None — GA4 Measurement ID is intentionally public (T-03-12 accepted). External script from Google CDN is standard GA4 pattern (T-03-13 accepted).

## Self-Check: PASSED

- app/layout.tsx exists and contains all required patterns
- Commit ea7b427 exists in git log
- No unexpected file deletions
