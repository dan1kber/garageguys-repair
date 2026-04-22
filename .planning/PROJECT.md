# Garage Door Co — LA & Orange County Landing Page

## What This Is

A conversion-focused landing page for a full-service garage door company serving Los Angeles and Orange County. It helps residential and commercial customers understand the service, trust the company, and submit a simple lead form — after which the company calls them back to quote and book.

## Core Value

A visitor lands, is immediately convinced this is the right company, and submits their name and phone in under 60 seconds.

## Requirements

### Validated

(None yet — ship to validate)

### Active

- [ ] Hero section with clear value proposition (same-day, best rates, experienced)
- [ ] Services section covering both installation and repair, residential and commercial
- [ ] Trust signals: years in business, licensed & insured, service area (LA + OC)
- [ ] Short lead capture form: name, phone, service type — one step
- [ ] Post-submit: thank-you confirmation shown to customer
- [ ] Post-submit: email notification sent to company with lead details
- [ ] Location-specific content for LA and Orange County (SEO)
- [ ] LocalBusiness JSON-LD schema markup
- [ ] Semantic HTML with proper heading hierarchy (SEO)
- [ ] Optimized meta title and description per page
- [ ] Fast load times via Next.js (Core Web Vitals / SEO)
- [ ] Mobile-responsive design

### Out of Scope

- Online booking calendar — company handles scheduling via callback
- Instant quote calculator — too complex for v1, form + callback is the flow
- Blog / content pages — single landing page for now
- Customer portal / login — not needed
- Payment processing — not transacted online

## Context

- **Domain**: `garageguys.repair` — keyword in the TLD strengthens local SEO signal
- **Canonical URL**: `https://garageguys.repair` (non-www preferred)
- **Market**: Highly competitive local service market in LA/OC — customers search "garage door repair near me" or city-specific terms and pick the first trusted result
- **Primary acquisition**: Organic SEO — must rank for high-intent local keywords
- **Target keywords**: "garage door repair Los Angeles", "garage door repair Orange County", "same-day garage door repair LA", "garage door installation Los Angeles", "emergency garage door repair Orange County"
- **Conversion model**: Visitor → form submit → company calls back → job booked
- **Tech**: Next.js (App Router) — excellent for SEO (SSR/SSG), Vercel deployment

## Constraints

- **Tech stack**: Next.js (App Router) + React — chosen for SSR, SEO, and Vercel deployment
- **Scope**: Single landing page — not a multi-page site
- **Form backend**: Email notification on submit (no CRM integration in v1)
- **Service area**: Los Angeles and Orange County only — content and schema must reflect this

## Key Decisions

| Decision | Rationale | Outcome |
|----------|-----------|---------|
| Next.js App Router | SSR for SEO + fast Vercel deploys | — Pending |
| Short 3-field form (name, phone, service type) | Minimize friction — company calls back for details | — Pending |
| LocalBusiness JSON-LD schema | Required for local SEO ranking signals | — Pending |
| Single landing page (not multi-page) | Focused conversion; easier to maintain for v1 | — Pending |
| Domain: garageguys.repair | Keyword in TLD (.repair) strengthens local SEO signal; non-www canonical | — Pending |

## Evolution

This document evolves at phase transitions and milestone boundaries.

**After each phase transition** (via `/gsd-transition`):
1. Requirements invalidated? → Move to Out of Scope with reason
2. Requirements validated? → Move to Validated with phase reference
3. New requirements emerged? → Add to Active
4. Decisions to log? → Add to Key Decisions
5. "What This Is" still accurate? → Update if drifted

**After each milestone** (via `/gsd-complete-milestone`):
1. Full review of all sections
2. Core Value check — still the right priority?
3. Audit Out of Scope — reasons still valid?
4. Update Context with current state

---
*Last updated: 2026-04-21 after initialization*
