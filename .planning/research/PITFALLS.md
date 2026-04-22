# Domain Pitfalls

**Domain:** Local service business landing page (garage door, LA/OC)
**Stack:** Next.js App Router, Vercel, email form backend
**Researched:** 2026-04-21
**Confidence:** HIGH for Next.js/SEO/CWV specifics (well-documented); HIGH for local SEO schema; MEDIUM for email deliverability specifics (provider-dependent)

---

## Critical Pitfalls

Mistakes that cause rewrites, ranking failures, or near-zero conversion rates.

---

### Pitfall 1: Rendering the page as a Client Component, killing SSR

**What goes wrong:** Adding `"use client"` at the top of `app/page.tsx` (or a parent layout wrapping the whole page) removes server-side rendering for that component tree. Google receives a mostly-empty HTML shell and indexes thin content.

**Why it happens:** Developers add interactivity (form state, animations, scroll effects) directly to the page component instead of isolating client components. The `"use client"` directive propagates downward — every child becomes a client component.

**Consequences:** The hero copy, services section, trust signals, and schema markup may not be in the initial HTML. Google's crawler does execute JavaScript but deprioritizes JS-rendered content vs. static HTML. Local keyword rankings suffer immediately.

**Warning signs:**
- `View Source` (not DevTools) shows `<div id="__next"></div>` with almost no text content
- Google Search Console shows indexed pages with thin content or missing descriptions
- Lighthouse SEO audit reports missing meta or heading issues on a page that looks fine in the browser

**Prevention:**
- Keep `app/page.tsx` as a Server Component (no `"use client"`)
- Isolate interactive elements: the lead form, mobile menu, any accordion — each gets its own `"use client"` file
- Rule of thumb: if the component has `useState`, `useEffect`, or event handlers, extract it; everything else stays server-rendered
- Verify with `curl https://your-domain.com | grep "garage door"` — if the text is present, SSR is working

**Phase:** Foundation / initial build. Get this right before writing any content.

---

### Pitfall 2: JSON-LD schema placed in a Client Component or injected via useEffect

**What goes wrong:** The `<script type="application/ld+json">` block for LocalBusiness schema is rendered inside a client component or appended to the DOM after hydration. Googlebot's structured data parser reads the initial HTML — dynamically injected JSON-LD is unreliable.

**Why it happens:** Developers copy a JSON-LD snippet from schema.org and drop it into whichever component file they're working in, not realizing that component is a Client Component.

**Consequences:** Rich results (star ratings, business info in Knowledge Panel) never appear. Local pack rankings are weakened. Schema Testing Tool may show the schema because it runs JavaScript — but Google's indexer is not guaranteed to process it the same way.

**Warning signs:**
- Google's Rich Results Test shows no structured data despite the schema being visible in DevTools
- `View Source` does not contain `"@type": "LocalBusiness"`

**Prevention:**
- Place JSON-LD in `app/page.tsx` using Next.js's built-in `<Script>` with `strategy="beforeInteractive"`, or better: render it directly in the Server Component as a `<script>` tag using `dangerouslySetInnerHTML` (safe here — it's static data you control)
- Alternatively, use Next.js `generateMetadata` for meta tags and a separate `<JsonLd>` server component for schema
- Validate with Google's Rich Results Test AND `View Source` — both must show the block

**Phase:** Foundation / SEO setup.

---

### Pitfall 3: Duplicate or missing `<title>` and `<meta name="description">` due to App Router metadata API misuse

**What goes wrong:** Next.js App Router's `generateMetadata` and static `metadata` export are the correct way to set page head tags. Using `next/head` (Pages Router API) inside App Router silently does nothing or duplicates tags. Similarly, defining `metadata` in both a layout and a page without understanding merge behavior results in double `<title>` tags.

**Why it happens:** Developers familiar with Pages Router use `import Head from 'next/head'` — this import still works syntactically in App Router files but has no effect in Server Components.

**Consequences:** Google sees no `<title>`, or sees two conflicting `<title>` tags. The default Vercel/Next.js title ("Create Next App") may rank instead of the target keyword title. Click-through rates from SERPs collapse.

**Warning signs:**
- `View Source` shows `<title>Create Next App</title>` or two `<title>` elements
- Google Search Console shows page titles that don't match what was written
- Lighthouse flags duplicate meta tags

**Prevention:**
- In `app/page.tsx` or `app/layout.tsx`, use only the `metadata` export or `generateMetadata` function — never `next/head`
- Keep `<title>` definition in `app/page.tsx` (not layout) so it's specific to the landing page
- Target title format: `"Garage Door Repair Los Angeles & Orange County | [Company Name]"` — keyword first
- Set a unique `description` under 160 characters that includes a local signal and a call to action

**Phase:** Foundation / SEO setup.

---

### Pitfall 4: NAP data inconsistency across the page, schema, and Google Business Profile

**What goes wrong:** The business name, address, and phone number (NAP) appear in three places: visible page content (footer/header), JSON-LD schema, and the Google Business Profile listing. If any of these differ — even formatting differences like "St." vs "Street", "(213)" vs "213-", or a truncated business name — local ranking signals are weakened.

**Why it happens:** The page is built before the GBP listing is finalized, or the developer types NAP data manually in multiple places instead of sourcing from a single constant.

**Consequences:** Google's local algorithm uses NAP consistency as a trust signal across citations. Inconsistency suppresses local pack rankings and can cause the wrong phone number to display in SERPs.

**Warning signs:**
- The phone number in the footer differs from the phone in the JSON-LD schema
- The business name in schema includes "LLC" or "Inc." but GBP does not (or vice versa)
- The address format in schema uses abbreviations that don't match GBP

**Prevention:**
- Define NAP data once in a single source-of-truth file (e.g., `lib/business.ts`) and import everywhere: page content, footer, and JSON-LD generation
- Before launch, copy-verify the phone number, business name, and address character-by-character against the GBP listing
- Use `PostalAddress` in JSON-LD with explicit `streetAddress`, `addressLocality`, `addressRegion`, `postalCode` — no informal strings

**Phase:** Foundation / content build. Lock NAP before writing schema.

---

### Pitfall 5: No spam protection on the lead form — bot submissions flood company email

**What goes wrong:** A publicly accessible form endpoint with no bot protection receives automated spam submissions within hours of launch. The company's email inbox fills with junk, real leads get buried, and the company stops trusting the form.

**Why it happens:** Simple forms with a `/api/submit` route and no validation layer are trivially targeted by form spam bots.

**Consequences:** Operator stops monitoring the lead email. Real leads are missed. The product is considered broken even though it technically works.

**Warning signs:**
- Submissions arrive at odd hours with garbled names/phone numbers
- Submission volume spikes without corresponding traffic increase
- Phone numbers in submissions are clearly invalid (e.g., `1111111111`)

**Prevention:**
- Implement Google reCAPTCHA v3 (invisible, no user friction) or Cloudflare Turnstile (zero-friction, privacy-respecting, recommended for Vercel deployments)
- Add a honeypot field: a hidden input that real users never fill but bots do — reject any submission where it has a value
- Server-side validation: reject submissions where `phone` is not 10 digits, `name` is empty, or `serviceType` is not in the allowed enum
- Rate-limit the API route: Next.js Route Handlers can use `@upstash/ratelimit` with a free Upstash Redis tier

**Phase:** Form implementation.

---

### Pitfall 6: Lead notification email going to spam — company never sees the lead

**What goes wrong:** The server-side Route Handler sends an email using a raw SMTP service or a naive Nodemailer setup with a shared IP. The email lands in the company's Gmail spam folder. The company assumes no leads are coming in.

**Why it happens:** Developers use `nodemailer` pointed at a generic transactional provider (or even Gmail SMTP directly) without SPF/DKIM configured on the sending domain. Shared IP pools from cheap providers have poor sender reputation.

**Consequences:** Every lead is silently lost. No business impact from the page until discovered — often weeks later.

**Warning signs:**
- The thank-you confirmation shows for the user but the company reports receiving no emails
- Test submissions are found in the company's spam folder with "via sendgrid.net" or similar headers
- The `From` address is a no-reply on a domain with no SPF record

**Prevention:**
- Use a reputable transactional email provider with dedicated infrastructure: Resend (built for Next.js, clean API, good deliverability) or SendGrid
- Set the `From` address to a real company domain address (e.g., `leads@garagedoorco.com`) — not a generic sender domain
- Ensure SPF, DKIM, and DMARC records are set on the sending domain before launch
- Send a test submission to the company email address and check headers — confirm it passes DKIM and does not hit spam
- Add the sending IP/domain to the company's email safe senders list as a backup

**Phase:** Form implementation / pre-launch verification.

---

## Moderate Pitfalls

---

### Pitfall 7: CTA buried below the fold — visitors leave without seeing the form

**What goes wrong:** The hero section contains a value proposition and brand imagery but the form or primary CTA button is positioned below a large image carousel, video, or verbose intro paragraph. On mobile, users must scroll significantly before encountering any conversion action.

**Why it happens:** Designers prioritize visual impact over conversion hierarchy. The form is treated as a section rather than a primary element.

**Consequences:** Bounce rate increases. Form submission rate is low despite adequate traffic. Heatmaps show most users never reach the form.

**Warning signs:**
- On a 375px-wide mobile viewport, the form is not visible without scrolling
- The first interactive element a user can act on is a "Learn More" anchor link rather than the form or a phone number

**Prevention:**
- Place a sticky "Call Now" click-to-call button in the mobile header — always visible regardless of scroll position
- Put the lead form in the hero section, side-by-side with the headline on desktop, stacked below the headline on mobile
- The CTA hierarchy should be: (1) click-to-call phone number, (2) lead form, (3) secondary anchors to sections
- Test on a real phone at 375px width before any other device

**Phase:** UI build / hero section.

---

### Pitfall 8: No click-to-call link on mobile — the most common local service conversion path is broken

**What goes wrong:** The phone number is displayed as plain text (`<p>213-555-0100</p>`) rather than an `<a href="tel:213-555-0100">` link. Mobile users who want to call immediately cannot tap to dial.

**Why it happens:** The phone number is styled as display text in a design system and the developer doesn't add the `tel:` href.

**Consequences:** Mobile visitors who are ready to convert (the hottest leads) cannot act on impulse. They leave and call a competitor whose number is tappable.

**Warning signs:**
- Tapping the phone number on a real iOS/Android device does not open the dialer
- Google Search Console shows high mobile impressions but low CTR

**Prevention:**
- Every phone number on the page must be wrapped in `<a href="tel:+12135550100">` — no exceptions
- Include the country code (`+1`) in the `href` for reliability across devices
- Style the link to look like a button on mobile (large tap target, minimum 44x44px)
- The sticky mobile header should contain this link prominently

**Phase:** UI build.

---

### Pitfall 9: Thin or generic service area content — no location signals for Google

**What goes wrong:** The page mentions "serving Los Angeles and Orange County" once in the footer. There is no substantive content signaling relevance to specific cities, neighborhoods, or local context. Google has no strong geographic signal to rank the page for city-specific queries.

**Why it happens:** The developer treats location as a metadata concern (schema only) rather than a content concern.

**Consequences:** The page ranks weakly or not at all for "garage door repair [city]" queries. The JSON-LD schema alone is insufficient — Google expects content relevance to back up geographic claims.

**Warning signs:**
- The word "Los Angeles" appears fewer than 3 times in visible body content
- No specific neighborhoods or OC cities are mentioned (Irvine, Anaheim, Long Beach, etc.)
- The page could be copy-pasted for any city with only the footer changed

**Prevention:**
- Write a dedicated "Service Area" section listing specific cities/communities served in LA and OC
- Naturally include city names in the hero subheadline, services section intro, and trust signals section
- Example: "Trusted by homeowners across Burbank, Glendale, Pasadena, Irvine, Anaheim, and all of Los Angeles and Orange County"
- This content should be server-rendered body text — not hidden, not in aria-labels only

**Phase:** Content writing / SEO section.

---

### Pitfall 10: Unoptimized images destroying Core Web Vitals (LCP)

**What goes wrong:** The hero section uses a large JPEG or PNG (`background-image` in CSS or a raw `<img>` tag) without proper sizing, format optimization, or lazy loading configuration. On mobile, the hero image is the Largest Contentful Paint element and takes 4–8 seconds to load.

**Why it happens:** Images are dropped in from a stock photo library or designer export at full resolution. Next.js `<Image>` is not used, or is used incorrectly (no `priority` prop on the above-the-fold image).

**Consequences:** LCP score fails (target: under 2.5s). CWV failure is now a confirmed ranking signal. Users on mobile connections bounce before the page feels loaded. Vercel's Edge Network alone does not fix this — the image itself must be optimized.

**Warning signs:**
- Lighthouse reports LCP > 2.5s and identifies the hero image as the LCP element
- The hero `<img>` has no `width` and `height` attributes, causing layout shift (CLS)
- Images are served as `.jpg` or `.png` instead of `.webp` or `.avif`

**Prevention:**
- Use Next.js `<Image>` component for all images — it auto-serves WebP/AVIF, generates srcset, and enforces `width`/`height`
- Add `priority` prop to the hero image (disables lazy loading for the LCP element)
- For hero background images: use `<Image>` with `fill` and `sizes` rather than CSS `background-image`
- Set explicit `sizes` attribute so the browser fetches the correct resolution per viewport
- Target: hero image file size under 100KB after optimization

**Phase:** UI build / performance pass.

---

### Pitfall 11: Form fields that increase friction and reduce submission rate

**What goes wrong:** The form grows beyond the minimum viable fields during development. Additions like "address," "message/describe your issue," "email," "best time to call," and "how did you hear about us" feel useful but each added field measurably reduces conversion rate.

**Why it happens:** Stakeholders ask for more data. The developer accommodates without pushback.

**Consequences:** Submission rates drop. The company's callback flow doesn't need this data — they gather it on the phone.

**Warning signs:**
- The form has more than 4 fields
- Any field requires the user to think or type more than a short string
- A "message" textarea exists

**Prevention:**
- Hold to exactly 3 fields: name, phone, service type (dropdown with 3-4 options)
- "Service type" as a dropdown (not a text field) is the maximum data collection that doesn't hurt conversion
- If additional data is ever requested, it belongs in the callback conversation — not the form
- The form's job is to get a phone number. Everything else is secondary.

**Phase:** Form design. Must be enforced at design review, not implementation.

---

### Pitfall 12: No post-submit confirmation UX — user submits twice or is left uncertain

**What goes wrong:** After the form submits, either (a) nothing visible happens and the user submits again, creating duplicate leads, or (b) the page hard-redirects to a generic "404" or the same form in reset state, leaving the user unsure the submission worked.

**Why it happens:** The API Route Handler is implemented but the React state managing the post-submit UI state is forgotten or incomplete.

**Consequences:** Duplicate submissions. User anxiety. Lower trust. If the company calls back and the user doesn't recall submitting, the call feels like a cold call.

**Warning signs:**
- Submitting the form twice in a row produces two email notifications with identical data
- After submission, the form is still visible and fillable
- No "thank you" message appears

**Prevention:**
- Use a React state flag (`submitted: boolean`) to conditionally render either the form or a thank-you message
- Thank-you message should: confirm receipt, set expectations ("We'll call you within [X hours]"), display the company phone number for immediate callback if preferred
- Disable the submit button immediately on click to prevent double submission (set `disabled` attribute while the API call is in flight)
- The Route Handler should be idempotent where possible (rate-limit by phone number)

**Phase:** Form implementation.

---

### Pitfall 13: `ahrefs` / Google Search Console shows the page indexed under `www.` AND non-`www.` — duplicate indexing

**What goes wrong:** Both `https://garagedoorco.com` and `https://www.garagedoorco.com` return 200 OK responses with identical content. Google indexes both versions, splits PageRank between them, and may choose the non-preferred version as canonical.

**Why it happens:** Vercel serves both by default. No canonical redirect is configured. The `<link rel="canonical">` tag is absent or points to a relative URL.

**Consequences:** Link equity is split. The wrong URL may rank. Duplicate content penalty risk (low but real in a competitive local market where every signal matters).

**Warning signs:**
- Both `curl -I https://garagedoorco.com` and `curl -I https://www.garagedoorco.com` return `200`
- Google Search Console shows impressions for both URL variants
- `View Source` shows no `<link rel="canonical">` or shows a relative canonical

**Prevention:**
- In Next.js `metadata`, set `alternates.canonical` to the absolute preferred URL (e.g., `https://garagedoorco.com`)
- Configure a Vercel redirect rule (or `next.config.js` redirect) to 301 `www.` to non-`www.` (or vice versa — pick one and commit)
- Verify: `curl -I https://www.garagedoorco.com` should return `301` to the canonical version

**Phase:** Deployment / pre-launch.

---

### Pitfall 14: Missing or incorrect `serviceArea` in JSON-LD — schema provides no geographic signal

**What goes wrong:** The LocalBusiness JSON-LD schema includes basic business info (name, phone, address) but omits `serviceArea` or `areaServed`. Google's local algorithm uses these fields to understand which geographic queries the business is relevant to.

**Why it happens:** Developers copy a minimal LocalBusiness schema example from schema.org or a blog post that predates `serviceArea` best practices.

**Consequences:** The schema validates without errors but contributes no geographic relevance signal. The page must rely entirely on content mentions of city names for local ranking.

**Warning signs:**
- Google's Rich Results Test shows a valid LocalBusiness schema with no `areaServed` or `serviceArea` property
- The schema's `address` lists only one city (the business HQ) but the service covers two counties

**Prevention:**
- Add `areaServed` as an array of `GeoCircle` or `City` objects covering LA and OC:
  ```json
  "areaServed": [
    { "@type": "City", "name": "Los Angeles" },
    { "@type": "City", "name": "Orange" },
    { "@type": "AdministrativeArea", "name": "Los Angeles County" },
    { "@type": "AdministrativeArea", "name": "Orange County" }
  ]
  ```
- Also set `"@type": ["LocalBusiness", "HomeAndConstructionBusiness"]` for category specificity
- Add `priceRange`, `openingHours`, and `hasOfferCatalog` for richer schema coverage

**Phase:** SEO / schema implementation.

---

## Minor Pitfalls

---

### Pitfall 15: Layout shift (CLS) from font loading — Google penalizes visual instability

**What goes wrong:** A custom web font is loaded asynchronously. Before the font loads, the browser renders system fallback text at a different size. When the custom font swaps in, the layout shifts — headings reflow, the CTA button moves. This registers as Cumulative Layout Shift.

**Prevention:**
- Use `font-display: optional` or `font-display: swap` with a well-matched fallback font stack
- In Next.js App Router, use `next/font` (built-in font optimization) — it self-hosts fonts, eliminates the third-party request, and sets `font-display` correctly automatically
- Define a CSS `size-adjust` fallback to minimize metric differences between the web font and the fallback

**Phase:** UI build / typography setup.

---

### Pitfall 16: `robots.txt` or `noindex` accidentally blocking the page in development config carried to production

**What goes wrong:** During development, `robots.txt` is set to `Disallow: /` or the page metadata includes `robots: { index: false }` to prevent premature indexing. This is never removed before launch.

**Prevention:**
- Use an environment variable (`NEXT_PUBLIC_ROBOTS_ENABLED`) to control the `robots` metadata value
- In production: `{ index: true, follow: true }`; in preview/dev: `{ index: false }`
- Verify after launch: `curl https://garagedoorco.com/robots.txt` must not show `Disallow: /`
- Google Search Console's URL Inspection tool confirms indexability within 24h of launch

**Phase:** Pre-launch checklist.

---

### Pitfall 17: Phone number in an image or non-copyable format

**What goes wrong:** The phone number is embedded in a logo, badge image, or SVG in a way that cannot be selected, copied, or tapped as a `tel:` link. Screen readers cannot read it. Google cannot extract it for local citations.

**Prevention:**
- Always render the phone number as real text in the DOM, wrapped in a `tel:` anchor
- If a design badge element contains the phone number, overlay real text on top of a decorative background — never embed the number in a rasterized asset

**Phase:** UI build.

---

### Pitfall 18: Vercel preview deployments indexed by Google

**What goes wrong:** Vercel's preview deployment URLs (`project-git-branch-org.vercel.app`) are publicly accessible. If any external site links to a preview URL, or if Googlebot discovers it, a duplicate of the production page gets indexed.

**Prevention:**
- Enable Vercel's "Password Protection" on preview deployments, or use the `X-Robots-Tag: noindex` header on non-production branches
- Set `VERCEL_ENV` check in metadata: if not `"production"`, set `robots: { index: false }`

**Phase:** Deployment setup.

---

## Phase-Specific Warning Map

| Phase Topic | Likely Pitfall | Mitigation |
|-------------|---------------|------------|
| Project setup / App Router scaffold | Client component SSR kill (Pitfall 1) | Keep `page.tsx` as Server Component from day one |
| Metadata and SEO config | Wrong metadata API, missing canonical (Pitfalls 3, 13) | Use `metadata` export only; set absolute canonical URL |
| JSON-LD schema | Schema in Client Component, missing `areaServed` (Pitfalls 2, 14) | Server Component script tag; full schema with service area |
| NAP data entry | Inconsistency across schema/content/GBP (Pitfall 4) | Single source-of-truth `lib/business.ts` constant |
| Hero / UI build | Buried CTA, no click-to-call, CLS, image LCP (Pitfalls 7, 8, 10, 15) | Form in hero; sticky tel: link; next/font; Image with priority |
| Content writing | Thin location signals (Pitfall 9) | Explicit service area section with city names |
| Form implementation | Too many fields, no spam protection, no confirmation UX (Pitfalls 5, 11, 12) | 3 fields max; honeypot + Turnstile; submitted state |
| Email / notifications | Spam delivery failure (Pitfall 6) | Resend with verified domain; SPF/DKIM before launch |
| Deployment | noindex in prod, duplicate www/non-www, preview indexed (Pitfalls 13, 16, 18) | Environment-gated robots; 301 www redirect; preview protection |
| Pre-launch QA | Phone not tappable, number in image (Pitfalls 8, 17) | Real-device test; DOM text for all phone numbers |

---

## Sources

- Next.js App Router documentation: rendering model, `metadata` API, `<Image>` component, `next/font` — HIGH confidence (established, stable APIs)
- Google Search Central: LocalBusiness schema, `areaServed`, rich results requirements — HIGH confidence
- Core Web Vitals specification (LCP, CLS thresholds) — HIGH confidence (Google official)
- Local SEO NAP consistency: established local SEO practice — HIGH confidence
- Email deliverability (SPF/DKIM/DMARC, transactional provider selection) — MEDIUM confidence (provider landscape evolves; Resend recommendation based on Next.js ecosystem fit as of training cutoff)
- Conversion rate optimization for local service forms (field count impact) — MEDIUM confidence (well-studied pattern; specific lift numbers are context-dependent)
- Cloudflare Turnstile as spam protection: available and well-integrated as of training cutoff — MEDIUM confidence (verify current Vercel/Next.js integration docs at implementation time)
