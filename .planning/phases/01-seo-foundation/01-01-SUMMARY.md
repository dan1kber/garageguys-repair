---
phase: 01-seo-foundation
plan: "01"
subsystem: scaffold
tags: [nextjs, tailwind-v4, typescript, scaffold, nap-data]
dependency_graph:
  requires: []
  provides: [lib/business.ts, app/layout.tsx, app/page.tsx, postcss.config.mjs, app/globals.css]
  affects: [01-02, 01-03, 01-04]
tech_stack:
  added:
    - next@16.2.4
    - react@19.2.4
    - tailwindcss@4.2.4
    - "@tailwindcss/postcss@4.2.4"
    - typescript@5
  patterns:
    - Tailwind v4 PostCSS plugin (no tailwind.config.js)
    - Next.js App Router Server Components
    - NAP data module (lib/business.ts)
key_files:
  created:
    - lib/business.ts
    - app/page.tsx
    - app/layout.tsx
    - app/globals.css
    - postcss.config.mjs
    - package.json
    - tsconfig.json
    - next.config.ts
  modified: []
decisions:
  - "Scaffolded via create-next-app into /tmp/garage-guys then rsync'd to repo root (directory name Const contains capital letters, rejected by npm naming rules)"
  - "Tailwind v4.2.4 confirmed installed by default via --tailwind flag with create-next-app@latest (Next.js 16.2.4)"
metrics:
  duration: "~2 min 26s"
  completed: "2026-04-21"
  tasks_completed: 2
  tasks_total: 2
  files_created: 16
  files_modified: 0
---

# Phase 1 Plan 1: Scaffold + lib/business.ts Summary

**One-liner:** Next.js 16.2.4 + Tailwind v4.2.4 scaffold with TypeScript, plus lib/business.ts NAP data module containing exact Garage Guys business data (name, phone, 12 service cities).

## Tasks Completed

| Task | Name | Commit | Files |
|------|------|--------|-------|
| 1 | Scaffold Next.js 15 project with Tailwind v4 | b80e3f8 | app/, postcss.config.mjs, package.json, tsconfig.json, globals.css, layout.tsx, page.tsx |
| 2 | Create lib/business.ts NAP data module | f604dd9 | lib/business.ts |

## Decisions Made

1. **Scaffold workaround**: `create-next-app` refuses to scaffold into a directory with capital letters in the name ("Const"). Used `/tmp/garage-guys` as scaffold target then rsync'd all files to the repo root (excluding .git, node_modules, .next).

2. **Tailwind v4 confirmed by default**: The `--tailwind` flag in `create-next-app@latest` (Next.js 16.2.4) installs Tailwind v4.2.4 automatically — no manual upgrade needed. Assumption A1 from RESEARCH.md confirmed correct.

3. **Geist font kept in layout.tsx**: The scaffold includes Geist/Geist_Mono font imports from `next/font/google`. These are kept for now; Phase 2 will review and potentially replace with a system font or local font (per PERF-03/04 requirements). This is not a violation of CLAUDE.md rules.

## Success Criteria Verification

| Criteria | Status |
|----------|--------|
| `npm run build` exits 0 | PASS |
| `npm list tailwindcss` shows 4.x | PASS (4.2.4) |
| `postcss.config.mjs` uses `@tailwindcss/postcss` | PASS |
| `app/globals.css` begins with `@import "tailwindcss"` | PASS |
| `lib/business.ts` exports BUSINESS with exact values | PASS |
| No `address` or `licenseNumber` in lib/business.ts | PASS |
| `app/page.tsx` has no `'use client'` | PASS |
| `app/layout.tsx` has no `'use client'` and has `lang="en"` | PASS |

## Deviations from Plan

### Auto-fixed Issues

None — plan executed exactly as written, with one expected workaround documented under Decisions Made (npm naming restriction for directory with capital letters).

## Threat Surface Scan

No new security-relevant surface introduced. `lib/business.ts` contains only public business data (name, phone, service area) — no secrets, credentials, or PII. Matches T-01-01 disposition: accept.

`app/page.tsx` is a Server Component with no `'use client'` — T-01-02 mitigation verified.

## Known Stubs

- `app/page.tsx`: Minimal placeholder (`<p>Garage Guys — coming soon.</p>`). Intentional — this plan establishes scaffold only. Plans 01-02 through 01-04 wire full page content.

## Self-Check: PASSED

Files exist:
- lib/business.ts: FOUND
- app/page.tsx: FOUND
- app/layout.tsx: FOUND
- postcss.config.mjs: FOUND

Commits exist:
- b80e3f8: FOUND
- f604dd9: FOUND
