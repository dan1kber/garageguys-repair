---
phase: "03"
plan: "03"
subsystem: lead-capture
tags: [api, route-handler, telegram, validation, zod]
dependency_graph:
  requires:
    - "03-02"  # lead-schema.ts must exist
  provides:
    - POST /api/lead route handler
  affects:
    - components/LeadForm.tsx  # calls this endpoint on submit
tech_stack:
  added: []
  patterns:
    - Next.js App Router Route Handler (server-only)
    - Zod server-side validation (defense-in-depth)
    - Telegram Bot API via native fetch
    - Graceful degradation pattern (missing env var → log + return ok)
key_files:
  created:
    - app/api/lead/route.ts
  modified: []
decisions:
  - "Telegram-only: Resend/email removed per explicit user decision before execution"
  - "Promise.allSettled used even for single channel to match plan contract and ease future expansion"
  - "Missing credentials guard returns {ok:true} to preserve form UX (D-16)"
metrics:
  duration: "5 minutes"
  completed: "2026-04-22"
  tasks_completed: 1
  tasks_total: 1
  files_created: 1
  files_modified: 0
---

# Phase 03 Plan 03: API Route Handler Summary

## One-liner

Telegram-only POST /api/lead route with server-side Zod validation, Pacific timestamp, and graceful degradation for missing credentials.

## What Was Built

Created `app/api/lead/route.ts` — a Next.js App Router Route Handler that:

1. Parses the JSON request body
2. Runs server-side Zod validation via `leadSchema.safeParse()` (defense-in-depth against tampered client requests)
3. Returns `400` with `error.flatten()` on invalid input
4. On valid input: builds a Pacific timestamp and sends a Telegram message in D-11 format
5. Returns `{ ok: true }` on success — even if Telegram credentials are missing (logs server-side instead)

## Deviations from Plan

### Key Override Applied

**Telegram-only: Resend email removed**
- **Directive:** User key override before execution — "Telegram-only notifications. No Resend/email at all."
- **Action:** Removed all Resend imports, `resend.emails.send()`, `buildEmailHtml()` helper, `RESEND_API_KEY`, `COMPANY_EMAIL` usage
- **Result:** Simpler route with only Telegram channel; `Promise.allSettled` retained for single channel (matches plan contract, eases future expansion)
- **Files modified:** app/api/lead/route.ts

## Known Stubs

None — route is fully functional. Telegram credentials (`TELEGRAM_BOT_TOKEN`, `TELEGRAM_CHAT_ID`) must be set in `.env.local` for the notification to fire at runtime.

## Threat Flags

None — all threat model mitigations present:
- T-03-05: `leadSchema.safeParse()` on every request before external calls
- T-03-08: Credentials only in `process.env` (server-side); no `NEXT_PUBLIC_` prefix

## Self-Check: PASSED

- `app/api/lead/route.ts` exists: FOUND
- Commit `f6a2520` exists: FOUND
- TypeScript: no errors (`npx tsc --noEmit` exits 0)
- No `use client` directive: confirmed absent
