import { BUSINESS } from '@/lib/business'

// Server Component — no 'use client'
export default function StickyMobileCTABar() {
  return (
    <div className="sticky bottom-0 md:hidden px-4 py-3">
      <a
        href={`tel:${BUSINESS.phone}`}
        className="flex items-center justify-center gap-2.5 w-full bg-[#f97316] hover:bg-[#ea6c10] active:scale-95 text-white text-base font-bold uppercase tracking-wide py-3.5 rounded-xl shadow-lg hover:shadow-[0_6px_20px_rgba(249,115,22,0.45)] transition-all duration-150"
      >
        <svg
          aria-hidden="true"
          focusable="false"
          width="20" height="20" viewBox="0 0 24 24"
          fill="none" stroke="currentColor" strokeWidth="2"
          strokeLinecap="round" strokeLinejoin="round"
          className="phone-wiggle"
        >
          <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 13.5 19.79 19.79 0 0 1 1.62 4.87 2 2 0 0 1 3.6 2.69h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L7.91 10a16 16 0 0 0 6.12 6.12l.94-.94a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 17.29z" />
        </svg>
        Call Now &mdash; {BUSINESS.phoneDisplay}
      </a>
    </div>
  )
}
