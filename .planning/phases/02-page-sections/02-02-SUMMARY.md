---
phase: 02-page-sections
plan: "02"
subsystem: ui-components
tags: [hero, next-image, lcp, cta, server-component]
dependency_graph:
  requires: []
  provides: [components/HeroSection.tsx, public/hero.jpg]
  affects: [app/page.tsx]
tech_stack:
  added: []
  patterns: [next/image fill with loading=eager+fetchPriority=high, position:relative fill container, Server Component with gradient overlay]
key_files:
  created:
    - components/HeroSection.tsx
    - public/hero.jpg
  modified: []
decisions:
  - "Used loading=eager + fetchPriority=high per Next.js 16 API (priority prop is deprecated)"
  - "Section has position:relative in className — required for next/image fill to position correctly"
  - "Form placeholder slot (static div) sized and positioned for Phase 3 LeadForm drop-in"
  - "Hero image sourced from Unsplash photo-1558618666-fcd25c85cd64 (1920x1280 JPEG, 379KB)"
metrics:
  duration: "56s"
  completed: "2026-04-22"
  tasks_completed: 2
  tasks_total: 2
  files_changed: 2
---

# Phase 02 Plan 02: Hero Section Summary

One-liner: LCP-optimized hero section with Unsplash garage door photo, dark gradient overlay, H1 keyword target, and Phase 3 form placeholder slot using next/image fill with loading=eager + fetchPriority=high.

## Tasks Completed

| Task | Name | Commit | Files |
|------|------|--------|-------|
| 1 | Source and place hero.jpg from Unsplash | dfd1836 | public/hero.jpg |
| 2 | Create HeroSection.tsx component | 7bb23ab | components/HeroSection.tsx |

## Verification Results

- public/hero.jpg: JPEG, 1920x1280, 379KB — valid image, well above 50KB minimum
- HeroSection.tsx: Server Component (no `'use client'` directive)
- H1 contains exact text: "Garage Door Repair in Los Angeles & Orange County" (CTA-01)
- Image uses `loading="eager"` and `fetchPriority="high"` (CTA-04 — not the deprecated `priority` prop)
- Section parent has `position:relative` in className — fill image positions correctly
- Form placeholder card visible in right column (desktop) / below heading (mobile) (CTA-03)
- Section has `min-h-screen` — no height collapse before image loads
- `npm run build` exits 0 (TypeScript checks pass)

## Requirements Addressed

- CTA-01: H1 with exact keyword text "Garage Door Repair in Los Angeles & Orange County"
- CTA-03: Form placeholder slot above fold on desktop (right column)
- CTA-04: next/image with loading=eager + fetchPriority=high for LCP optimization

## Deviations from Plan

None — plan executed exactly as written.

## Known Stubs

- Form placeholder card (right column): static `<div>` with "Get a Free Estimate" heading and "We call you back within 1 hour" subtext. Phase 3 will replace this slot with the real `<LeadForm />` Client Component.

## Threat Surface

No new threat surface beyond what the plan's threat model covers. The hero.jpg is a static public asset with no secrets. No new network endpoints introduced.

## Self-Check: PASSED

| Item | Status |
|------|--------|
| components/HeroSection.tsx | FOUND |
| public/hero.jpg | FOUND |
| Commit dfd1836 (hero.jpg) | FOUND |
| Commit 7bb23ab (HeroSection.tsx) | FOUND |
