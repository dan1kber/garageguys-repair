import { HouseSimple, Phone } from '@phosphor-icons/react/dist/ssr'
import { BUSINESS } from '@/lib/business'
import { LegalLinks } from './LegalModal'

// Server Component — no 'use client'
export default function Footer() {
  return (
    <footer className="bg-white border-t border-slate-200">
      <div className="max-w-screen-xl mx-auto px-4 lg:px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-4">

        {/* Brand */}
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg bg-[#f97316] flex items-center justify-center shrink-0">
            <HouseSimple size={14} weight="fill" color="white" aria-hidden="true" />
          </div>
          <span className="font-heading font-black text-slate-900 text-sm tracking-tight">
            GARAGE <span className="text-[#f97316]">GUYS</span>
          </span>
          <span className="text-slate-400 text-xs ml-1">· LA &amp; OC · 24/7</span>
        </div>

        {/* Phone */}
        <a
          href={`tel:${BUSINESS.phone}`}
          className="inline-flex items-center gap-2 text-slate-500 hover:text-slate-900 text-sm font-semibold transition-colors"
        >
          <Phone size={14} weight="fill" color="#f97316" aria-hidden="true" />
          {BUSINESS.phoneDisplay}
        </a>

        {/* Legal links + copyright */}
        <div className="flex flex-col items-center sm:items-end gap-1">
          <LegalLinks />
          <p className="text-slate-400 text-xs">© {new Date().getFullYear()} {BUSINESS.name}</p>
        </div>

      </div>
    </footer>
  )
}
