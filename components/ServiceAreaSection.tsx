import { BUSINESS } from '@/lib/business'

// Server Component — no 'use client'
export default function ServiceAreaSection() {
  return (
    <section className="bg-[#0f172a] py-16 lg:py-20">
      <div className="max-w-screen-xl mx-auto px-4 lg:px-8">
        <div className="mb-10">
          <p className="text-[#f97316] text-xs font-bold uppercase tracking-[0.2em] mb-3">Coverage</p>
          <h2 className="font-heading text-3xl lg:text-4xl font-bold text-white">
            Serving Los Angeles &amp; Orange County
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="bg-[#1a2744] border border-[#1e3a5f] rounded-xl p-6">
            <div className="flex items-center gap-2 mb-4">
              <span className="text-lg">📍</span>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#f97316]">Los Angeles County</p>
            </div>
            <ul className="grid grid-cols-2 gap-x-4 gap-y-2">
              {BUSINESS.serviceCities.la.map((city) => (
                <li key={city} className="text-sm text-[#94a3b8] flex items-center gap-1.5">
                  <span className="w-1 h-1 rounded-full bg-[#f97316] shrink-0" />
                  {city}
                </li>
              ))}
            </ul>
          </div>
          <div className="bg-[#1a2744] border border-[#1e3a5f] rounded-xl p-6">
            <div className="flex items-center gap-2 mb-4">
              <span className="text-lg">📍</span>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#f97316]">Orange County</p>
            </div>
            <ul className="grid grid-cols-2 gap-x-4 gap-y-2">
              {BUSINESS.serviceCities.oc.map((city) => (
                <li key={city} className="text-sm text-[#94a3b8] flex items-center gap-1.5">
                  <span className="w-1 h-1 rounded-full bg-[#f97316] shrink-0" />
                  {city}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
