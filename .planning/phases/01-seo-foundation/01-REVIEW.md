---
phase: 01-seo-foundation
reviewed: 2026-04-21T00:00:00Z
depth: standard
files_reviewed: 11
files_reviewed_list:
  - app/globals.css
  - app/layout.tsx
  - app/page.tsx
  - app/robots.ts
  - app/sitemap.ts
  - lib/business.ts
  - next.config.ts
  - package.json
  - postcss.config.mjs
  - tsconfig.json
  - vercel.json
findings:
  critical: 1
  warning: 2
  info: 2
  total: 5
status: issues_found
---

# Phase 1: Code Review Report

**Reviewed:** 2026-04-21
**Depth:** standard
**Files Reviewed:** 11
**Status:** issues_found

## Summary

Phase 1 SEO Foundation is well-structured. All CLAUDE.md critical rules are satisfied: `app/page.tsx` has no `'use client'`, NAP data is sourced exclusively from `lib/business.ts`, the phone number is wrapped in `<a href="tel:...">`, JSON-LD renders in a Server Component via a native `<script>` tag with the correct XSS escape, and `robots.ts` correctly gates crawling on `VERCEL_ENV === 'production'` with `force-dynamic` set.

One critical issue will break the build entirely: phantom version numbers in `package.json` (Next.js 16, React 19.2.4) that do not exist on npm. Two warnings cover a volatile sitemap timestamp and a missing Schema.org `closes` value for full 24/7 coverage. Two info items flag an unloaded Geist font reference and a minor Schema.org convention.

---

## Critical Issues

### CR-01: Phantom package versions that do not exist on npm

**File:** `package.json:13,17`
**Issue:** `"next": "16.2.4"` and `"eslint-config-next": "16.2.4"` reference a version that has never been published — Next.js 16 does not exist. The latest stable is 15.x. `"react": "19.2.4"` and `"react-dom": "19.2.4"` also do not exist (React 19 latest is 19.0.x). Any fresh `npm install` will fail with `ETARGET: No matching version found`, breaking CI/CD, Vercel deployments, and all contributor onboarding.

**Fix:**
```json
"dependencies": {
  "next": "15.3.1",
  "react": "19.0.0",
  "react-dom": "19.0.0"
},
"devDependencies": {
  "eslint-config-next": "15.3.1",
  ...
}
```
Run `npm install` after updating to regenerate `package-lock.json` and confirm resolution.

---

## Warnings

### WR-01: Volatile `lastModified` in sitemap causes false churn on every request

**File:** `app/sitemap.ts:8`
**Issue:** `lastModified: new Date()` evaluates to the current timestamp on every request. Every crawl will see a new modification date, signalling to Googlebot that the page has changed when it has not. This wastes crawl budget and can delay indexing of real content changes.

**Fix:**
```ts
lastModified: new Date('2026-04-21'),
```
Update this date manually whenever the page content meaningfully changes. Alternatively, derive it from a build-time constant so it is stable across requests but updated on deploys.

---

### WR-02: `closes: '23:59'` misses the last minute of each day for 24/7 operation

**File:** `lib/business.ts:12`
**Issue:** Schema.org's convention for a business that never closes is to use `opens: '00:00'` and `closes: '23:59'` per day — however this definition explicitly excludes 23:59–24:00 (the last minute of the day). Google's structured data documentation recommends using `"opens": "00:00"` paired with `"closes": "23:59"` and considers it valid for 24/7 intent, but some validators flag the gap. More importantly, a future reader may interpret `23:59` as a typo or a legitimate closing time.

**Fix:**
```ts
hours: {
  spec: { opens: '00:00', closes: '23:59' },  // Schema.org 24/7 convention — intentional
  display: '24/7',
},
```
Add the inline comment (shown above) explaining this is intentional, not a data entry error. This is the accepted Schema.org pattern and is currently implemented correctly; the comment removes ambiguity.

---

## Info

### IN-01: Geist font CSS variables declared but font never loaded

**File:** `app/globals.css:11-12`, `app/layout.tsx` (entire file)
**Issue:** `globals.css` maps `--font-sans` and `--font-mono` to `var(--font-geist-sans)` and `var(--font-geist-mono)` via the `@theme` block. However, `layout.tsx` never imports Geist from `next/font/google` or `next/font/local`, so those CSS variables are undefined at runtime. The `body` font-family falls back to `Arial, Helvetica, sans-serif`. The `@theme` declarations are dead and misleading.

**Fix — Option A:** Remove the Geist references from `globals.css` if a system font stack is intentional:
```css
@theme inline {
  --color-background: var(--background);
  --color-foreground: var(--foreground);
}
```

**Fix — Option B:** Wire up Geist in `layout.tsx` if brand fonts are desired:
```ts
import { Geist, Geist_Mono } from 'next/font/google'

const geistSans = Geist({ subsets: ['latin'], variable: '--font-geist-sans' })
const geistMono = Geist_Mono({ subsets: ['latin'], variable: '--font-geist-mono' })

// Then apply to <html>:
<html lang="en" className={`${geistSans.variable} ${geistMono.variable}`}>
```

---

### IN-02: `openingHoursSpecification` is a plain object, not an array

**File:** `app/page.tsx:21-33`
**Issue:** The JSON-LD `openingHoursSpecification` value is a single object. The Schema.org specification defines this property as expecting an array of `OpeningHoursSpecification` objects. Google's Rich Results documentation and most validators accept both singular and array forms, so this is unlikely to cause a rejection. However the array form is more explicit and forward-compatible if per-day overrides are ever needed.

**Fix:**
```ts
openingHoursSpecification: [
  {
    '@type': 'OpeningHoursSpecification',
    dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
    opens: BUSINESS.hours.spec.opens,
    closes: BUSINESS.hours.spec.closes,
  },
],
```

---

_Reviewed: 2026-04-21_
_Reviewer: Claude (gsd-code-reviewer)_
_Depth: standard_
