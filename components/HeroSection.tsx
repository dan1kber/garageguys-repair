import Image from 'next/image'
import { Trophy, Star, Lightning, ShieldCheck, ArrowRight, Phone } from '@phosphor-icons/react/dist/ssr'
import { BUSINESS } from '@/lib/business'
import LeadForm from './LeadForm'
import MobileEstimateButton from './MobileEstimateButton'

// Server Component — no 'use client'
export default function HeroSection() {
  const stats = [
    { Icon: Trophy, stat: '12+', label: 'Years' },
    { Icon: Star, stat: '4.9', label: 'Rating' },
    { Icon: Lightning, stat: 'Same-Day', label: 'Service' },
    { Icon: ShieldCheck, stat: '24/7', label: 'Emergency' },
  ]

  return (
    <section className="relative">
      {/* Hero photo */}
      <Image
        src="/hero.jpg"
        alt="Garage door"
        fill
        className="object-cover object-center"
        loading="eager"
        fetchPriority="high"
        sizes="100vw"
        quality={85}
      />

      {/* Mobile: 30% white overlay. Desktop: left-fade so photo shows on right */}
      <div className="absolute inset-0 bg-white/60 lg:hidden" aria-hidden="true" />
      <div
        className="absolute inset-0 hidden lg:block"
        style={{
          background: 'linear-gradient(to right, rgba(255,255,255,0.88) 0%, rgba(255,255,255,0.45) 50%, rgba(255,255,255,0.0) 100%)',
        }}
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-screen-xl mx-auto px-6 lg:px-8 py-16 pb-10 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8 items-center">

          {/* Left column */}
          <div>
            {/* Eyebrow pill */}
            <div className="inline-flex items-center gap-2 bg-orange-50 border border-orange-200 rounded-full px-3 py-1.5 mb-5">
              <span className="w-1.5 h-1.5 rounded-full bg-[#f97316] shrink-0" aria-hidden="true" />
              <span className="text-[#f97316] text-[11px] font-bold uppercase tracking-[0.18em]">Los Angeles &amp; Orange County</span>
            </div>

            <h1 className="font-heading text-[34px] lg:text-[48px] font-black leading-[1.05] text-slate-900">
              Garage Door<br />
              <span className="text-[#f97316]">Repair</span>{' '}&amp; Installation
            </h1>

            {/* Trust badges row — desktop only */}
            <div className="mt-5 hidden lg:flex flex-wrap gap-2">
              {[
                { Icon: Lightning, label: 'Same-Day Service' },
                { Icon: Star, label: '4.9 Google' },
              ].map(({ Icon, label }) => (
                <span key={label} className="inline-flex items-center gap-1.5 bg-white border border-slate-200 rounded-full px-3 py-1.5 text-[11px] font-semibold text-slate-700 shadow-sm">
                  <Icon size={12} weight="fill" color="#f97316" aria-hidden="true" />
                  {label}
                </span>
              ))}
            </div>

            {/* Mobile CTA */}
            <MobileEstimateButton className="cta-pulse mt-7 flex lg:hidden items-center justify-center gap-2.5 bg-[#f97316] hover:bg-[#ea6c10] text-white font-black text-base uppercase tracking-wide py-4 px-6 rounded-2xl transition-all active:scale-95 shadow-[0_4px_20px_rgba(249,115,22,0.35)]">
              Get My Free Estimate
              <ArrowRight size={18} weight="bold" aria-hidden="true" />
            </MobileEstimateButton>

            {/* Mobile stats — 4 columns inside hero, replaces TrustBar */}
            <div className="mt-5 grid grid-cols-4 lg:hidden rounded-2xl overflow-hidden bg-white shadow-sm border border-slate-100">
              {stats.map(({ Icon, stat, label }, i) => (
                <div key={label} className={`flex flex-col items-center justify-center py-4 px-1 text-center ${i < 3 ? 'border-r border-slate-100' : ''}`}>
                  <Icon size={16} weight="fill" color="#f97316" aria-hidden="true" />
                  <p className="font-black text-slate-900 text-[13px] mt-1.5 leading-tight whitespace-nowrap">{stat}</p>
                  <p className="text-slate-400 text-[9px] leading-tight mt-0.5 uppercase tracking-wide">{label}</p>
                </div>
              ))}
            </div>

            {/* Desktop: direct call button */}
            <a
              href={`tel:${BUSINESS.phone}`}
              className="mt-6 hidden lg:inline-flex items-center gap-3 bg-slate-900 hover:bg-slate-800 text-white font-bold text-lg px-6 py-4 rounded-xl transition-all duration-150 hover:shadow-lg hover:-translate-y-px"
            >
              <Phone size={20} weight="fill" aria-hidden="true" />
              {BUSINESS.phoneDisplay}
            </a>
            <p className="mt-2 text-xs text-slate-500 hidden lg:block lg:ml-1">Available 24/7 · Callback in 60 min</p>

          </div>

          {/* Right column: form — desktop only */}
          <div className="hidden lg:block">
            <LeadForm />
          </div>

        </div>
      </div>
    </section>
  )
}
