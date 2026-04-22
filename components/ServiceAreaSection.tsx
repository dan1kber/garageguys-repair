import { BUSINESS } from '@/lib/business'

// Server Component — no 'use client'
// SVC-06 (standalone section): city names from lib/business.ts — server-rendered SEO signal
export default function ServiceAreaSection() {
  return (
    <section className="py-8 lg:py-12">
      <div className="max-w-screen-xl mx-auto px-4 lg:px-8">
        <h2 className="font-heading text-2xl font-bold text-text-primary mb-8">
          Serving Los Angeles &amp; Orange County
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div>
            <p className="text-sm text-text-muted uppercase tracking-[0.05em] mb-3">
              Los Angeles County
            </p>
            <ul className="text-base text-text-primary space-y-1">
              {BUSINESS.serviceCities.la.map((city) => (
                <li key={city}>{city}</li>
              ))}
            </ul>
          </div>
          <div>
            <p className="text-sm text-text-muted uppercase tracking-[0.05em] mb-3">
              Orange County
            </p>
            <ul className="text-base text-text-primary space-y-1">
              {BUSINESS.serviceCities.oc.map((city) => (
                <li key={city}>{city}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
