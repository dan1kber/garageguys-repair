# Phase 3: Lead Capture & Notifications - Discussion Log

> **Audit trail only.** Do not use as input to planning, research, or execution agents.
> Decisions are captured in CONTEXT.md — this log preserves the alternatives considered.

**Date:** 2026-04-22
**Phase:** 03-lead-capture
**Areas discussed:** Service type options, Post-submit thank-you, Notification content, Validation & error UX

---

## Service Type Options

| Option | Description | Selected |
|--------|-------------|----------|
| Match service cards | Residential Repair, New Door Install, Opener Repair/Install, Commercial, Emergency — mirrors 6 service cards | ✓ |
| Simpler 4-option list | Repair, Installation, Opener, Emergency — shorter, faster to scan on mobile | |
| Problem-first wording | "My door won't open", "Need a new door", etc. — customer describes situation | |

**User's choice:** Match service cards (5 options mirroring the page sections)

| Option | Description | Selected |
|--------|-------------|----------|
| Emergency first | Highest urgency = first option, reduces friction for emergency callers | ✓ |
| Emergency last | Logical category order: Repair → Install → Opener → Commercial → Emergency | |

**User's choice:** Emergency / 24-7 first

---

## Post-Submit Thank-You

| Option | Description | Selected |
|--------|-------------|----------|
| Replace form inline | Form card swaps to thank-you message — no redirect, visitor stays on page | ✓ |
| Redirect to /thank-you | Full page redirect — easier GA4 page view tracking but leaves landing page | |

**User's choice:** Replace form inline

| Option | Description | Selected |
|--------|-------------|----------|
| Short + phone number | "Thanks! We'll call you back within 1 hour." + phone number for urgent cases | ✓ |
| Short, no phone | Clean minimal message, callback expectation only | |
| Personalized with name | Uses submitted name in the message | |

**User's choice:** Short + phone number (BUSINESS.phoneDisplay as tel: link)

---

## Notification Content

| Option | Description | Selected |
|--------|-------------|----------|
| Simple HTML email | Clean HTML with orange accent, lead details table, scannable before calling | ✓ |
| Plain text only | No HTML, maximum deliverability, minimal setup | |
| Rich HTML with CTA | HTML + click-to-call button | |

**User's choice:** Simple HTML email

| Option | Description | Selected |
|--------|-------------|----------|
| Concise structured Telegram | 🔔 New Lead\nName/Phone/Service/Time with clean spacing | ✓ |
| One-liner | Single line with all data | |
| Emoji labels | Each field prefixed with a relevant emoji | |

**User's choice:** Concise structured format

---

## Validation & Error UX

| Option | Description | Selected |
|--------|-------------|----------|
| Inline per-field | Error below each input in red — standard, accessible, minimal layout shift | ✓ |
| Top-of-form banner | Single red banner listing all errors | |
| Both inline + summary | Extra feedback, more visual noise | |

**User's choice:** Inline per-field, below each input

| Option | Description | Selected |
|--------|-------------|----------|
| US only, 10 digits | Strip non-digits, require exactly 10, clear error message | ✓ |
| Non-empty only | Minimum friction, but allows garbage data | |
| Libphonenumber (international) | Full international validation — overkill for local LA company | |

**User's choice:** US only, 10 digits

---

## Deferred Ideas

None — discussion stayed within phase scope
