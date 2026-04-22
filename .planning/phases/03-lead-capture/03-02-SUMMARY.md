---
phase: "03"
plan: "02"
subsystem: lead-capture
tags: [zod, validation, schema, env-config]
dependency_graph:
  requires: []
  provides: [lib/lead-schema.ts, .env.example]
  affects: [components/LeadForm.tsx, app/api/lead/route.ts]
tech_stack:
  added: [zod@4.3.6, react-hook-form, "@hookform/resolvers", resend, vitest]
  patterns: [shared-zod-schema, transform-pipe-pattern, env-documentation]
key_files:
  created:
    - lib/lead-schema.ts
    - lib/lead-schema.test.ts
    - .env.example
  modified:
    - .gitignore
    - package.json
    - package-lock.json
decisions:
  - "Zod v4 enum error API uses { error: string } not { errorMap: () => ... } — updated pattern accordingly"
  - ".gitignore had .env* glob — added !.env.example negation so example file is committable"
  - "Installed Vitest for test runner since no test framework was configured"
metrics:
  duration: "~4 minutes"
  completed: "2026-04-22"
  tasks_completed: 2
  tasks_total: 2
---

# Phase 3 Plan 02: Shared Zod Schema & Env Docs Summary

**One-liner:** Zod v4 lead validation schema with phone digit-strip transform using `.pipe()`, plus `.env.example` documenting all 5 Phase 3 env vars.

---

## Tasks Completed

| Task | Name | Commit | Files |
|------|------|--------|-------|
| 1 (RED) | Failing tests for lead-schema | 352bf12 | lib/lead-schema.test.ts |
| 1 (GREEN) | Implement lib/lead-schema.ts | b15e05d | lib/lead-schema.ts, package.json, package-lock.json |
| 2 | Create .env.example + .gitignore update | ca135a4 | .env.example, .gitignore |

---

## What Was Built

### lib/lead-schema.ts

Shared Zod v4 validation schema imported by both the client form and the server route handler. Exports:

- `SERVICE_OPTIONS` — readonly tuple of 5 service types, Emergency first (D-01)
- `leadSchema` — Zod object with name (min 2, trim), phone (strip non-digits → length 10), serviceType (enum)
- `LeadFormValues` — `z.input<typeof leadSchema>` — raw user input type (phone is raw string)
- `LeadData` — `z.output<typeof leadSchema>` — normalized output type (phone is 10-digit string)

### lib/lead-schema.test.ts

7 behavioral tests covering all acceptance criteria. All pass (Vitest).

### .env.example

Documents all 5 Phase 3 env vars with placeholder values only:
- `RESEND_API_KEY`, `COMPANY_EMAIL` (Resend — documented but Telegram-only active)
- `TELEGRAM_BOT_TOKEN`, `TELEGRAM_CHAT_ID` (Telegram notification)
- `NEXT_PUBLIC_GA4_ID` (GA4 conversion tracking)

---

## Deviations from Plan

### Auto-fixed Issues

**1. [Rule 1 - Bug] Zod v4 enum errorMap API replaced with error string**
- **Found during:** Task 1 GREEN phase (test 4 failing)
- **Issue:** PATTERNS.md specified `errorMap: () => ({ message: '...' })` — Zod v3 syntax. Installed Zod was v4.3.6 which uses `{ error: 'message string' }` for enum errors
- **Fix:** Changed `z.enum(SERVICE_OPTIONS, { errorMap: () => ({ message: '...' }) })` to `z.enum(SERVICE_OPTIONS, { error: 'Please select a service type.' })`
- **Files modified:** lib/lead-schema.ts
- **Commit:** b15e05d

**2. [Rule 2 - Missing critical functionality] .gitignore negation for .env.example**
- **Found during:** Task 2 setup
- **Issue:** `.gitignore` had `.env*` glob which would prevent `.env.example` from being committed. Task 2 requires committing .env.example
- **Fix:** Added `!.env.example` negation rule to .gitignore
- **Files modified:** .gitignore
- **Commit:** ca135a4

**3. [Rule 3 - Blocking] Installed Vitest for test runner**
- **Found during:** Task 1 TDD setup
- **Issue:** No test runner in package.json — plan specified `npx jest` or `npx vitest`. Vitest chosen for better ESM/TypeScript support with Next.js 15
- **Fix:** `npm install -D vitest`
- **Commit:** b15e05d (included in package.json changes)

---

## Threat Surface Scan

No new network endpoints, auth paths, or file access patterns introduced. `lib/lead-schema.ts` is a pure validation module with no side effects. `.env.example` contains only placeholder values — no real credentials. No threat flags.

---

## Known Stubs

None — this plan produces a pure schema module and env documentation, neither of which has UI rendering.

---

## Self-Check: PASSED

| Item | Status |
|------|--------|
| lib/lead-schema.ts | FOUND |
| lib/lead-schema.test.ts | FOUND |
| .env.example | FOUND |
| Commit 352bf12 (RED tests) | FOUND |
| Commit b15e05d (GREEN impl) | FOUND |
| Commit ca135a4 (.env.example) | FOUND |
