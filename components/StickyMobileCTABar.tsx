import { BUSINESS } from '@/lib/business'

// Server Component — no 'use client'
// CTA-02: sticky mobile CTA bar with tel: link — CSS-only, no JS (D-13)
// md:hidden: hidden at >= 768px viewport
// sticky bottom-0: NOT position:fixed — fixed removes element from flow and renders on all viewports
// Parent <main> and <body> must NOT have overflow:hidden (would break sticky)
export default function StickyMobileCTABar() {
  return (
    <div className="sticky bottom-0 md:hidden bg-surface border-t border-[#334155] h-14 flex items-stretch">
      <a
        href={`tel:${BUSINESS.phone}`}
        className="flex items-center justify-center gap-2 w-full bg-accent text-white text-base font-medium"
      >
        {/* Phone icon — decorative, aria-hidden */}
        <svg
          aria-hidden="true"
          focusable="false"
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 13.5 19.79 19.79 0 0 1 1.62 4.87 2 2 0 0 1 3.6 2.69h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L7.91 10a16 16 0 0 0 6.12 6.12l.94-.94a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 17.29z" />
        </svg>
        Call Now &mdash; {BUSINESS.phoneDisplay}
      </a>
    </div>
  )
}
