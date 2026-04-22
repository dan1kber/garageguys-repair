# Requirements — Garage Door Co Landing Page

## v1 Requirements

### SEO & Metadata

- [ ] **SEO-01**: Page has keyword-first meta title (e.g. "Garage Door Repair Los Angeles & Orange County | [Company]") and meta description under 160 chars with local signal and CTA
- [ ] **SEO-02**: LocalBusiness JSON-LD schema includes name, phone, address, areaServed (LA + OC cities), openingHours, serviceType, and CA contractor license number
- [ ] **SEO-03**: `app/sitemap.ts` and `app/robots.ts` generated; production robots allows crawling; non-production robots blocks indexing
- [ ] **SEO-04**: Canonical URL set; www vs non-www 301 redirect configured on Vercel
- [ ] **SEO-05**: Open Graph meta tags (title, description, image) for social sharing
- [ ] **SEO-06**: All page content server-rendered — `app/page.tsx` is never a Client Component

### Hero & CTAs

- [x] **CTA-01**: H1 contains primary keyword ("Garage Door Repair in Los Angeles & Orange County") and is the first heading on the page
- [x] **CTA-02**: Sticky mobile CTA bar (full-width "Call Now" button with `tel:` link) appears after hero scroll on mobile viewports
- [x] **CTA-03**: Lead form is positioned in or immediately below the hero section (above the fold on desktop)
- [x] **CTA-04**: Hero image is optimized for LCP — served via `next/image` with `loading="eager"` and `fetchPriority="high"`

### Services

- [x] **SVC-01**: Residential repair and spring/cable/panel replacement service card
- [x] **SVC-02**: New garage door installation (residential) service card
- [x] **SVC-03**: Garage door opener repair and installation service card
- [x] **SVC-04**: Commercial garage door service card
- [x] **SVC-05**: 24/7 emergency service card with prominent messaging
- [x] **SVC-06**: Service area section lists explicit LA and Orange County cities in server-rendered body text

### Trust & Social Proof

- [x] **TRUST-01**: Star rating and review count displayed (e.g. "4.9 ★ (312 Google Reviews)") — Google-attributed
- [x] **TRUST-02**: Three customer review excerpts with name, neighborhood, and specific problem/outcome format
- [x] **TRUST-03**: Years in business badge prominently displayed in trust bar
- [ ] **TRUST-04**: "Licensed & Insured" badge; company's CA contractor license number displayed and verifiable *(overridden by D-09 — license badge removed per user decision; trust conveyed via years-in-business + review count)*

### Lead Form

- [ ] **FORM-01**: Lead form collects exactly 3 fields: full name, phone number, service type (dropdown)
- [ ] **FORM-02**: Form headline sets expectations: "Get a Free Estimate — We Call You Back Within 1 Hour"
- [ ] **FORM-03**: Submit button uses action-oriented label ("Get a Free Estimate" or "Call Me Back Now") — not "Submit"
- [ ] **FORM-04**: Form shows loading state during submission; button disabled after click to prevent double-submit
- [ ] **FORM-05**: Successful submission replaces form with inline thank-you confirmation message
- [x] **FORM-06**: Client-side Zod validation with error messages per field before submission
- [x] **FORM-07**: Server-side Zod validation in Route Handler before processing lead

### Notifications

- [ ] **EMAIL-01**: On form submit, company receives email with lead's name, phone, and service type
- [ ] **EMAIL-02**: Email sent via Resend from a verified company domain (not Gmail/Yahoo)
- [ ] **EMAIL-03**: Sending domain configured with SPF, DKIM, and DMARC records to ensure deliverability
- [ ] **NOTIF-01**: On form submit, a Telegram message is sent to the company's Telegram bot with the lead's name, phone number, and service type (instant mobile notification via Telegram Bot API)

### Analytics & Tracking

- [ ] **ANALYTICS-01**: Google Analytics 4 installed via `next/script` with `strategy="afterInteractive"`
- [ ] **ANALYTICS-02**: Form submission tracked as a GA4 conversion event (for Google Ads optimization)
- [ ] **ANALYTICS-03**: Google Search Console verified; sitemap submitted at launch

### Performance

- [ ] **PERF-01**: Lighthouse LCP < 2.5s on mobile
- [ ] **PERF-02**: Lighthouse CLS < 0.1 (no layout shift from fonts or images)
- [x] **PERF-03**: Fonts loaded via `next/font` (eliminates external Google Fonts request and CLS)
- [x] **PERF-04**: Page is fully mobile-responsive at 375px viewport width

---

## v2 Requirements (Deferred)

- Before/after photo gallery — content-dependent (requires real job photos)
- Technician profiles — content-dependent
- FAQ section with FAQ schema markup — conversion boost but not blocking
- Spam/bot protection (Cloudflare Turnstile / honeypot) — add if spam becomes a problem
- Vercel Analytics (Speed Insights) — nice-to-have; GA4 covers tracking needs in v1
- Google Business Profile integration guidance — operational, not code
- Chat widget — company must staff it; deferred
- Multi-city landing pages (e.g. `/los-angeles`, `/orange-county`) — for deeper SEO coverage in v2

---

## Out of Scope

- Online booking calendar — company handles scheduling via callback; too complex for v1
- Instant quote calculator — form + callback is the model; calculator adds scope risk
- Blog / content pages — single landing page only in v1
- Customer portal or login — not relevant to lead gen model
- Payment processing — not transacted online
- Live chat — requires staffing; excluded
- Multi-step form — 3 fields requires no steps

---

## Traceability

| REQ-ID | Phase | Status |
|--------|-------|--------|
| SEO-01 | Phase 1 | Pending |
| SEO-02 | Phase 1 | Pending |
| SEO-03 | Phase 1 | Pending |
| SEO-04 | Phase 1 | Pending |
| SEO-05 | Phase 1 | Pending |
| SEO-06 | Phase 1 | Pending |
| CTA-01 | Phase 2 | Pending |
| CTA-02 | Phase 2 | Pending |
| CTA-03 | Phase 2 | Pending |
| CTA-04 | Phase 2 | Pending |
| SVC-01 | Phase 2 | Pending |
| SVC-02 | Phase 2 | Pending |
| SVC-03 | Phase 2 | Pending |
| SVC-04 | Phase 2 | Pending |
| SVC-05 | Phase 2 | Pending |
| SVC-06 | Phase 2 | Pending |
| TRUST-01 | Phase 2 | Pending |
| TRUST-02 | Phase 2 | Pending |
| TRUST-03 | Phase 2 | Pending |
| TRUST-04 | Phase 2 | Pending |
| PERF-03 | Phase 2 | Pending |
| PERF-04 | Phase 2 | Pending |
| FORM-01 | Phase 3 | Pending |
| FORM-02 | Phase 3 | Pending |
| FORM-03 | Phase 3 | Pending |
| FORM-04 | Phase 3 | Pending |
| FORM-05 | Phase 3 | Pending |
| FORM-06 | Phase 3 | Complete |
| FORM-07 | Phase 3 | Complete |
| EMAIL-01 | Phase 3 | Pending |
| EMAIL-02 | Phase 3 | Pending |
| EMAIL-03 | Phase 3 | Pending |
| NOTIF-01 | Phase 3 | Pending |
| ANALYTICS-01 | Phase 3 | Pending |
| ANALYTICS-02 | Phase 3 | Pending |
| PERF-01 | Phase 4 | Pending |
| PERF-02 | Phase 4 | Pending |
| ANALYTICS-03 | Phase 4 | Pending |
