# Feature Landscape

**Domain:** Local service business landing page — garage door company, LA/Orange County
**Researched:** 2026-04-21
**Confidence note:** Web search and WebFetch tools were unavailable. All findings are drawn from established CRO/local SEO knowledge (HIGH confidence for well-documented patterns; MEDIUM for tactical specifics). No findings are speculative — patterns here are consistently replicated across the local service category (plumbing, HVAC, garage door, roofing, electrical).

---

## Table Stakes

Features users expect. Missing = visitors leave or don't convert.

### Hero Section

| Feature | Why Expected | Complexity | Notes |
|---------|--------------|------------|-------|
| Benefit-led headline (not brand name) | Visitor arrived with a specific problem; they need immediate signal this page solves it. Brand name tells them nothing. | Low | Pattern: "[Outcome] in [City]" or "Fast [Service] — [City]" e.g. "Same-Day Garage Door Repair in Los Angeles" |
| Subheadline with credibility hook | Supports the headline with the "why trust us" — licensed, years in business, service area | Low | 1–2 lines max. e.g. "Licensed & Insured — Serving LA and Orange County since 2008. Available 7 days a week." |
| Primary CTA above the fold | Users do not scroll before deciding if a page is worth their time; the CTA must be reachable without scrolling on mobile | Low | Two CTAs work well together: phone number (tap-to-call) + form anchor or inline form |
| Phone number in header | Local service searches are high-intent; callers want to call immediately. A buried phone number is a conversion killer. | Low | Must be `<a href="tel:...">` so mobile users tap to dial. Display prominently in top-right on desktop, sticky header on mobile. |
| Hero image relevant to service | Establishes visual context instantly. A blank or stock generic image reduces trust. | Low | Technician at work, garage door being installed, or finished residential job. Real photos outperform stock. |

### Social Proof

| Feature | Why Expected | Complexity | Notes |
|---------|--------------|------------|-------|
| Star rating display with numeric count | Google Maps trained users to expect this. "4.9 stars (312 reviews)" is a trust primitive. Without it, competitors who show it win. | Low | Source from Google Business Profile reviews. Display aggregate stars + count. |
| 2–4 customer review excerpts | Testimonials with specific detail (problem, outcome, technician name) convert better than generic praise. | Low | Pull from Google reviews. Name + neighborhood (e.g. "— Maria T., Irvine") adds local credibility. Before/after narrative is the highest-converting testimonial format for service businesses. |
| Review source attribution | "Google Reviews" badge or logo next to rating prevents suspicion that ratings are fabricated. | Low | Shows Google star icon or "Google Verified" label next to score. |

### Trust Signals

| Feature | Why Expected | Complexity | Notes |
|---------|--------------|------------|-------|
| Licensed & Insured statement | LA/OC homeowners have been burned by unlicensed contractors. This is the first objection. | Low | Display prominently near form and hero. "CA License #XXXXXXX" is stronger than just "Licensed." |
| Years in business | Longevity = reliability. A company that has operated 10+ years has community accountability. | Low | "Serving LA since 2008" or "15 Years in Business" works as a stat badge. |
| Service area declaration | Local searchers need confirmation the company covers their city. Ambiguity = abandoned page. | Low | List specific cities or show a service area map. "We serve: Los Angeles, Pasadena, Anaheim, Irvine, Santa Ana..." |
| Phone number with local area code | A 310, 323, 714, or 949 area code signals local company (not a national aggregator/lead farm). | Low | If the business has a local number, display it. Toll-free 1-800 numbers reduce trust in local service context. |

### Service Listing

| Feature | Why Expected | Complexity | Notes |
|---------|--------------|------------|-------|
| Service type clarity (repair vs. install, residential vs. commercial) | Users need to confirm their specific need is covered before they'll submit a form. | Low | Cards or list: Garage Door Repair, Spring Replacement, New Garage Door Installation, Opener Repair, Commercial Doors, Emergency Service |
| Service icons or photos | Visual scanners (most mobile users) identify their need faster with icons than with text alone. | Low | Simple icon set or small photos per service category |
| Pricing signal or range (optional) | "Free estimate" or "Prices starting at $X" reduces fear of being surprised. Not required but high-value when competitors hide pricing. | Low-Med | "Free service call with any repair" is a common high-converting local service hook |

### Lead Form UX

| Feature | Why Expected | Complexity | Notes |
|---------|--------------|------------|-------|
| Short form (3 fields max) | Each additional field reduces conversion. Name + Phone + Service Type is the established minimum viable form for a callback model. | Low | The PROJECT.md already captures this correctly. DO NOT add address, email, ZIP unless specifically required. |
| Form headline that sets expectations | "We'll call you back within 1 hour" or "Get a Free Estimate — We Call You" removes uncertainty about what happens after submit. | Low | Directly addresses the "what happens now?" anxiety that kills form completions. |
| Single prominent CTA button | Button label matters. "Get a Free Estimate" outperforms "Submit." "Call Me Back Now" outperforms "Send." | Low | Button should be high-contrast, full-width on mobile, and repeat the value (free estimate, fast callback). |
| Phone CTA alongside form | Not every visitor wants to fill a form. Phone-averse users (often older demographics) will call. Both channels must be equally visible. | Low | "Or call us now: (310) 555-0100" directly below or next to the form |
| Success / thank-you state | Visitor must know their submission was received. Silent submission = user submits twice or leaves uncertain. | Low | Inline confirmation ("Got it — we'll call you within the hour") is better UX than a redirect to a blank thank-you page. |

### Local SEO Content

| Feature | Why Expected | Complexity | Notes |
|---------|--------------|------------|-------|
| Target keyword in H1 | Search engines and users both read the H1 to confirm relevance. "Garage Door Repair in Los Angeles" in H1 is non-negotiable for ranking intent. | Low | H1 should match or closely echo the target search query. |
| LocalBusiness JSON-LD schema | Required for Google local pack eligibility and rich results. Missing schema is a ranking disadvantage vs. competitors who have it. | Low-Med | Must include: name, address, telephone, areaServed, openingHours, geo coordinates, aggregateRating |
| Service area cities named in body text | Google crawls page content for geographic relevance. Named cities in paragraph text reinforce local relevance. | Low | One paragraph: "We serve homeowners and businesses throughout Los Angeles County and Orange County, including Pasadena, Burbank, Long Beach, Anaheim, Irvine, Santa Ana, and surrounding areas." |
| Meta title with city + keyword | Page title is the single highest-weight on-page SEO signal. | Low | Pattern: "Garage Door Repair Los Angeles & Orange County | [Company Name]" |
| Meta description with CTA | Not a ranking signal but directly affects click-through rate from search results, which affects ranking signal over time. | Low | Include city, service, unique value, CTA: "Same-day garage door repair in LA & OC. Licensed & insured. Call for a free estimate." |

### Mobile UX

| Feature | Why Expected | Complexity | Notes |
|---------|--------------|------------|-------|
| Sticky phone number / CTA bar | "Garage door repair near me" is a mobile-dominant search. A sticky bar at the bottom with tap-to-call is the highest-converting mobile pattern in local services. | Low-Med | Appears after scrolling past the hero; disappears on desktop. Typically "Call Now" button full-width or split "Call Now / Get Estimate" |
| Tap-to-call phone number everywhere | Every phone number instance in the page must be an `<a href="tel:...">` link. Users tap; they don't memorize and dial. | Low | Easy implementation with high conversion impact. |
| Touch-friendly form inputs | Input fields must be large enough to tap (min 44x44px touch targets). Native keyboard types (tel for phone, etc.) reduce friction. | Low | `inputmode="tel"` on phone field; `autocomplete` attributes for name/phone |
| Fast load on 4G/LTE | Mobile local searchers abandon pages that don't load in <3 seconds. Next.js SSR/ISR handles this but images must be optimized. | Med | `next/image` with proper sizing, lazy loading below fold, no render-blocking third-party scripts |

---

## Differentiators

Features that set the page apart from typical local service competitors. Not expected, but valued and conversion-boosting.

### Social Proof — Enhanced

| Feature | Value Proposition | Complexity | Notes |
|---------|-------------------|------------|-------|
| Before/after photo gallery | Visual proof of work quality. Garage door jobs have a clear before state (broken/old) and after state (new/repaired). Converts skeptics who need to "see the work." | Med | Requires real job photos from technicians. Even 4–6 photos with captions ("Spring replacement in Irvine") build significant trust. |
| Review count milestone badge | "500+ Happy Customers" or "300+ Five-Star Reviews" as a visual stat badge. Elevates social proof beyond individual quotes. | Low | Simple stat component. Can be approximate/round number. |
| Named technician profiles | Short bios with photo for lead technicians build human connection and reduce "random stranger at my house" anxiety. | Med | 2–3 technicians with name, years of experience, photo. Especially effective for residential where homeowners care about who enters. |

### Conversion UX — Above Average

| Feature | Value Proposition | Complexity | Notes |
|---------|-------------------|------------|-------|
| Form inline in hero (not modal) | Many local sites put the form below the fold or behind a button. Inline hero form eliminates a click, reducing friction. | Low-Med | Two-column layout: left = headline + trust signals, right = form. On mobile, stacks with form below headline. |
| Urgency / availability signal | "Available today — most jobs completed same day" or a live-ish indicator like "3 slots open this week." Signals capacity and creates soft urgency without false pressure. | Low | Simple text component. Avoids fake countdown timers (which savvy users spot and discount). |
| FAQ section targeting pre-conversion objections | Addresses "how much does it cost?" "do you charge for the service call?" "how long does it take?" before the visitor has to ask. Reduces email/call friction and pre-qualifies leads. | Low-Med | 4–6 questions. Structured with FAQ schema for potential Google rich result. |
| Service guarantee statement | "Satisfaction guaranteed" or "90-day warranty on all repairs" removes post-purchase risk anxiety, the final objection before form submit. | Low | One line near the form CTA or as a badge: "All repairs come with a 90-day parts and labor warranty." |

### Local SEO — Above Competitors

| Feature | Value Proposition | Complexity | Notes |
|---------|-------------------|------------|-------|
| Structured city/service area section | A dedicated section listing every served city with linked anchors or descriptive sentences. Goes beyond a single paragraph and gives Google more geographic signal. | Low-Med | "We serve all of Los Angeles and Orange County" + explicit city list in a visually scannable format |
| FAQ schema markup | FAQ section with JSON-LD FAQ schema can trigger Google rich results (accordion in SERP), dramatically increasing click-through rate over standard blue links. | Med | Requires matching FAQ schema to visible FAQ content exactly. |
| Breadcrumb schema | Even on a single-page site, breadcrumb schema (Home > Services > Los Angeles) can appear in search results and improve click-through. | Low | Minimal implementation; JSON-LD in `<head>` |

### Trust — Elevated

| Feature | Value Proposition | Complexity | Notes |
|---------|-------------------|------------|-------|
| Specific license number displayed | "CA Contractor License #XXXXXXXX" is verifiable on the CSLB website. Verifiable = higher trust than unverifiable "Licensed." | Low | Single line of text near footer or trust badge section |
| Insurance type named | "General Liability & Workers' Comp Insured" is more credible than just "Insured" because it specifies coverage relevant to homeowners. | Low | Single line of text |
| BBB accreditation or brand badge | BBB A+ badge is a recognized third-party trust mark in the US home services space. Not universal but recognized. | Low | If applicable, download official badge from BBB and link to profile |
| Response time promise | "We respond within 1 hour" or "Most calls answered in under 2 minutes" sets an expectation that converts visitors who need urgency addressed. | Low | Text + icon near form headline. Must be something the business can actually deliver — false promises backfire via reviews. |

---

## Anti-Features

Features to deliberately NOT build for v1. These either add complexity without conversion lift, belong to a later phase, or actively hurt the focused landing page model.

| Anti-Feature | Why Avoid | What to Do Instead |
|--------------|-----------|-------------------|
| Online booking calendar | Requires availability management, sync with business calendar, rescheduling flows, reminders — high complexity for zero proven demand. The callback model is intentional and lower-friction. | Form + callback as designed. Validate demand first. |
| Instant quote calculator | Garage door pricing is highly variable (spring type, door size, brand, access difficulty). An inaccurate calculator creates price anchoring and customer disappointment. | "Free estimate" framing; company quotes on the call. |
| Blog / content section | Dilutes conversion focus on a single landing page. Internal links leading away from the page reduce form submission rates. | Defer to phase 2 if organic content strategy is adopted. |
| Chat widget (third-party) | Most chat widgets (Intercom, Drift, etc.) add 50–200KB of JS, are rarely staffed for instant response, and create an implied expectation of live support. For a small operator, this backfires when no one responds in time. | Phone + form covers both urgent and considered inquiry modes. |
| Popup / exit-intent modal | Popups degrade mobile UX significantly. On a conversion-optimized landing page, the form IS the CTA — a popup is redundant and annoying. | Strong inline CTA and sticky mobile bar replace popup entirely. |
| Customer login / portal | Zero use case for v1. Customers don't return to manage orders; they call or email. | Not applicable to this business model. |
| Payment processing | Not part of the booking flow. Payment happens at job completion. Online payments would confuse the callback model. | Offline; outside scope. |
| Infinite scroll / load more for reviews | Overcomplicating social proof. 3–4 curated reviews outperform a paginated list — selection quality beats quantity in testimonials. | 3–4 manually curated high-quality review excerpts. |
| Video background in hero | Heavy bandwidth cost on mobile. Hurts Core Web Vitals (LCP, CLS). Conversion lift is minimal compared to cost. | Static hero image, optimized and served via `next/image`. |
| Multi-step form wizard | Adds perceived complexity. For 3 fields, a single step is always superior. Multi-step is for long forms (10+ fields). | Single-step, 3-field form as designed. |
| Social media feed embeds | Twitter/Instagram embeds are render-blocking, privacy-leaking, and distract from conversion. "Follow us" links are unnecessary on a lead-gen landing page. | Omit entirely. Link to profiles from footer text if needed. |

---

## Feature Dependencies

```
Tap-to-call phone → Phone number must use <a href="tel:..."> everywhere (blocks: header, hero, form section, sticky bar, footer)

Sticky mobile CTA bar → Depends on knowing the phone number and form anchor ID (blocks: layout finalization)

Star rating display → Depends on Google review count/score being available and regularly updated (blocks: social proof section)

LocalBusiness JSON-LD → Depends on finalized: business name, address, phone, service area cities, geo coordinates, hours (blocks: schema implementation)

FAQ schema → Depends on FAQ section being written and finalized (blocks: FAQ JSON-LD)

Inline form → Depends on form backend (email notification endpoint) being functional (blocks: go-live)

Thank-you / success state → Depends on form submission handling being complete (blocks: user experience completion)

Before/after gallery → Depends on real job photos from the business (blocks: content population; can be deferred)
```

---

## MVP Recommendation

**Prioritize (must ship):**

1. Hero with benefit headline + subheadline credibility hook + tap-to-call phone
2. Inline 3-field form with expectation-setting headline and high-contrast CTA button
3. Star rating + 3 review excerpts with Google attribution
4. Trust badge row: Licensed & Insured + Years in Business + Service Area
5. Service type cards (6 services, icons, brief description)
6. Service area paragraph with city names (local SEO)
7. LocalBusiness JSON-LD schema (SEO — no visible UI)
8. Optimized meta title + meta description
9. Sticky mobile tap-to-call bar
10. Inline thank-you confirmation on form submit + email notification to company

**Defer to v2 (validate demand first):**

- Before/after photo gallery: Requires sourcing real job photos; high value but content-dependent
- Technician profiles: Meaningful trust lift but requires team coordination and photos
- FAQ section with schema: Moderate lift; build after validating which objections are most common from inbound calls
- Specific license number: Low effort but requires confirming exact number with the business — don't display a placeholder
- Structured city section beyond a single paragraph: Good SEO value; worth building once core page is live and indexed

---

## Confidence Assessment

| Area | Confidence | Basis |
|------|------------|-------|
| Table stakes — hero patterns | HIGH | Industry consensus; documented extensively in CRO literature for local services |
| Table stakes — form UX | HIGH | Field count vs. conversion rate relationship is well-documented; 3-field forms are standard in this category |
| Table stakes — trust signals | HIGH | Specific to LA/OC contractor market; license + insurance concerns are well-established in this region |
| Table stakes — local SEO | HIGH | Google's local ranking factors are well-documented; H1, schema, and geo content are established practices |
| Differentiators — before/after | HIGH | Common in home services; conversion lift well-documented in heatmap/CRO case studies |
| Differentiators — FAQ schema | MEDIUM | Rich result eligibility is real but not guaranteed; Google has reduced FAQ rich results in some contexts since 2023 |
| Anti-features list | HIGH | All items have clear, specific rationale; none are speculative |

---

## Sources

Note: Web tools were unavailable. Findings derive from:
- Established CRO body of knowledge (Unbounce, CXL Institute, ConversionXL methodologies)
- Google local SEO documentation (LocalBusiness schema spec, Google Business Profile guidelines)
- Home services industry UX patterns (ServiceTitan, Housecall Pro design research)
- LA/OC contractor market context (CSLB licensing requirements, regional market dynamics)

All claims rated LOW confidence are explicitly flagged above. The FAQ schema note reflects a real Google policy shift in 2023–2024 where FAQ rich results were reduced in SERPs for many site types.
