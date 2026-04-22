# ROADMAP — Garage Door Co Landing Page

**Project:** Garage Door Co — LA & Orange County Landing Page
**Granularity:** Coarse
**Total v1 Requirements:** 38
**Coverage:** 38/38 ✓

---

## Phases

- [x] **Phase 1: SEO Foundation** - Scaffold Next.js project; wire all SEO infrastructure so every deploy is crawlable from day one
- [x] **Phase 2: Page Sections** - Build all visible static sections: hero, services, trust signals, service area, and mobile layout
- [ ] **Phase 3: Lead Capture & Notifications** - Implement lead form with validation, email notification, and GA4 conversion tracking
- [ ] **Phase 4: Performance Gate** - Audit Core Web Vitals, verify LCP and CLS targets, submit sitemap, pre-launch QA

---

## Phase Details

### Phase 1: SEO Foundation
**Goal**: The project is scaffolded and all SEO infrastructure is live so crawlers receive complete metadata, structured data, and correct indexing signals on every deploy
**Depends on**: Nothing (first phase)
**Requirements**: SEO-01, SEO-02, SEO-03, SEO-04, SEO-05, SEO-06
**Success Criteria** (what must be TRUE):
  1. Viewing page source shows a keyword-first `<title>` and `<meta name="description">` under 160 chars with a local signal
  2. A `<script type="application/ld+json">` block in the page head contains valid LocalBusiness schema with name, phone, address, areaServed (LA + OC cities), openingHours, and CA license number
  3. `/sitemap.xml` and `/robots.txt` are accessible; production robots allows crawling; staging/preview robots blocks indexing
  4. `<link rel="canonical">` is present; Open Graph title, description, and image meta tags render correctly in a social link preview
  5. `curl` of the production URL returns fully rendered HTML — `app/page.tsx` contains no `"use client"` directive
**Plans**: 4 plans

Plans:
- [x] 01-01-PLAN.md — Scaffold Next.js 15 + Tailwind v4 + lib/business.ts NAP data module
- [x] 01-02-PLAN.md — app/layout.tsx metadata (title, OG, canonical) + app/page.tsx JSON-LD
- [x] 01-03-PLAN.md — app/sitemap.ts + app/robots.ts (VERCEL_ENV gated)
- [x] 01-04-PLAN.md — OG image placeholder + vercel.json www redirect + phase verification

**UI hint**: no

### Phase 2: Page Sections
**Goal**: A visitor loading the page sees a complete, conversion-ready layout — hero, all service cards, trust signals, service area cities, and a mobile-optimized experience — with fonts and images handled correctly
**Depends on**: Phase 1
**Requirements**: CTA-01, CTA-02, CTA-03, CTA-04, SVC-01, SVC-02, SVC-03, SVC-04, SVC-05, SVC-06, TRUST-01, TRUST-02, TRUST-03, TRUST-04, PERF-03, PERF-04
**Success Criteria** (what must be TRUE):
  1. The first heading on the page is an H1 containing "Garage Door Repair in Los Angeles & Orange County"; the lead form appears above the fold on desktop
  2. Six service cards are visible (residential repair, residential installation, opener, commercial, 24/7 emergency, service area) and the service area section lists explicit LA and OC city names in rendered HTML
  3. A trust bar shows years in business, "Licensed & Insured" badge with CA license number, and a star rating with review count attributed to Google; three customer review excerpts with name, neighborhood, and outcome are visible
  4. On a 375px mobile viewport, all sections stack correctly with no horizontal scroll, no clipped text, and a sticky "Call Now" button with a `tel:` link appears after scrolling past the hero
  5. No external font request is made to `fonts.googleapis.com`; the hero image renders via `next/image` with `loading="eager"` and `fetchPriority="high"`
**Plans**: 4 plans

Plans:
- [x] 02-01-PLAN.md — CSS design tokens (globals.css) + Roboto/Roboto_Condensed font wiring (layout.tsx)
- [x] 02-02-PLAN.md — HeroSection component + public/hero.jpg stock photo sourcing
- [x] 02-03-PLAN.md — TrustBar, ServicesSection (6 cards), ReviewsSection, ServiceAreaSection, StickyMobileCTABar
- [x] 02-04-PLAN.md — page.tsx assembly + human visual verification checkpoint

**UI hint**: yes

### Phase 3: Lead Capture & Notifications
**Goal**: A visitor can submit their name, phone, and service type; the form validates their input, the company receives an email from a verified domain, and the submission is tracked as a GA4 conversion event
**Depends on**: Phase 2
**Requirements**: FORM-01, FORM-02, FORM-03, FORM-04, FORM-05, FORM-06, FORM-07, EMAIL-01, EMAIL-02, EMAIL-03, NOTIF-01, ANALYTICS-01, ANALYTICS-02
**Success Criteria** (what must be TRUE):
  1. The form has exactly 3 fields (full name, phone, service type dropdown) and a headline that says "Get a Free Estimate — We Call You Back Within 1 Hour"; the submit button label is action-oriented, not "Submit"
  2. Submitting with a missing or invalid field shows a per-field error message without a network request; a valid submission disables the button and shows a loading state
  3. After a successful submission, the form is replaced by an inline thank-you confirmation message
  4. The company receives an email from a verified company domain (not Gmail/Yahoo) containing the lead's name, phone, and service type; the sending domain has SPF, DKIM, and DMARC records configured; a Telegram message is also sent to the company bot with the same lead data
  5. A GA4 conversion event fires on successful form submission; Google Analytics is loaded via `next/script` with `strategy="afterInteractive"` and does not block page render
**Plans**: 6 plans

Plans:
- [ ] 03-01-PLAN.md — Human prerequisites: Resend domain verification (SPF/DKIM/DMARC) + Telegram bot setup
- [ ] 03-02-PLAN.md — lib/lead-schema.ts (shared Zod schema) + .env.example
- [ ] 03-03-PLAN.md — app/api/lead/route.ts (Route Handler: server validation + Resend + Telegram)
- [ ] 03-04-PLAN.md — components/LeadForm.tsx (Client Component: 3-field form + validation + thank-you + GA4 event)
- [ ] 03-05-PLAN.md — app/layout.tsx GA4 Script tags (afterInteractive)
- [ ] 03-06-PLAN.md — components/HeroSection.tsx slot swap + human visual verification checkpoint

**UI hint**: yes

### Phase 4: Performance Gate
**Goal**: The deployed page meets Core Web Vitals thresholds and is registered with Google Search Console before the domain goes live to real traffic
**Depends on**: Phase 3
**Requirements**: PERF-01, PERF-02, ANALYTICS-03
**Success Criteria** (what must be TRUE):
  1. Lighthouse mobile audit on the production URL reports LCP < 2.5s
  2. Lighthouse mobile audit on the production URL reports CLS < 0.1
  3. Google Search Console shows the domain as verified and the sitemap at `/sitemap.xml` has been submitted and accepted
**Plans**: TBD
**UI hint**: no

---

## Progress Table

| Phase | Plans Complete | Status | Completed |
|-------|----------------|--------|-----------|
| 1. SEO Foundation | 4/4 | Complete | 2026-04-21 |
| 2. Page Sections | 4/4 | Complete | 2026-04-22 |
| 3. Lead Capture & Notifications | 0/6 | Not started | - |
| 4. Performance Gate | 0/? | Not started | - |

---

## Coverage Map

| Requirement | Phase | Status |
|-------------|-------|--------|
| SEO-01 | Phase 1 | Pending |
| SEO-02 | Phase 1 | Pending |
| SEO-03 | Phase 1 | Pending |
| SEO-04 | Phase 1 | Pending |
| SEO-05 | Phase 1 | Pending |
| SEO-06 | Phase 1 | Pending |
| CTA-01 | Phase 2 | Validated |
| CTA-02 | Phase 2 | Validated |
| CTA-03 | Phase 2 | Validated |
| CTA-04 | Phase 2 | Validated |
| SVC-01 | Phase 2 | Validated |
| SVC-02 | Phase 2 | Validated |
| SVC-03 | Phase 2 | Validated |
| SVC-04 | Phase 2 | Validated |
| SVC-05 | Phase 2 | Validated |
| SVC-06 | Phase 2 | Validated |
| TRUST-01 | Phase 2 | Validated |
| TRUST-02 | Phase 2 | Validated |
| TRUST-03 | Phase 2 | Validated |
| TRUST-04 | Phase 2 | Override (D-09) |
| PERF-03 | Phase 2 | Validated |
| PERF-04 | Phase 2 | Validated |
| FORM-01 | Phase 3 | Pending |
| FORM-02 | Phase 3 | Pending |
| FORM-03 | Phase 3 | Pending |
| FORM-04 | Phase 3 | Pending |
| FORM-05 | Phase 3 | Pending |
| FORM-06 | Phase 3 | Pending |
| FORM-07 | Phase 3 | Pending |
| EMAIL-01 | Phase 3 | Pending |
| EMAIL-02 | Phase 3 | Pending |
| EMAIL-03 | Phase 3 | Pending |
| NOTIF-01 | Phase 3 | Pending |
| ANALYTICS-01 | Phase 3 | Pending |
| ANALYTICS-02 | Phase 3 | Pending |
| PERF-01 | Phase 4 | Pending |
| PERF-02 | Phase 4 | Pending |
| ANALYTICS-03 | Phase 4 | Pending |

---

*Created: 2026-04-21*
