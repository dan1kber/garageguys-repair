import { BUSINESS } from '@/lib/business'

// Server Component — no 'use client'
// SVC-01 through SVC-06: 6 service cards
// D-11: 2-col grid desktop / 1-col mobile
// D-12: card 6 city names from lib/business.ts (server-rendered SEO signal)
export default function ServicesSection() {
  // SVC-06: city names from lib/business.ts — never hardcoded
  const allCities = [
    ...BUSINESS.serviceCities.la,
    ...BUSINESS.serviceCities.oc,
  ].join(', ')

  const services = [
    {
      id: 'residential-repair',
      title: 'Residential Repair',
      description:
        'Spring, cable, panel, and track repairs. We fix what\u2019s broken, fast.',
      icon: (
        <svg
          aria-hidden="true"
          focusable="false"
          width="32"
          height="32"
          viewBox="0 0 24 24"
          fill="none"
          stroke="#f97316"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />
        </svg>
      ),
    },
    {
      id: 'installation',
      title: 'New Door Installation',
      description:
        'Full residential garage door installation with same-day scheduling.',
      icon: (
        <svg
          aria-hidden="true"
          focusable="false"
          width="32"
          height="32"
          viewBox="0 0 24 24"
          fill="none"
          stroke="#f97316"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
          <line x1="3" y1="9" x2="21" y2="9" />
          <line x1="3" y1="15" x2="21" y2="15" />
          <line x1="9" y1="9" x2="9" y2="21" />
          <line x1="15" y1="9" x2="15" y2="21" />
        </svg>
      ),
    },
    {
      id: 'opener',
      title: 'Opener Repair & Install',
      description:
        'All major opener brands. Belt, chain, and smart openers installed or repaired.',
      icon: (
        <svg
          aria-hidden="true"
          focusable="false"
          width="32"
          height="32"
          viewBox="0 0 24 24"
          fill="none"
          stroke="#f97316"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <rect x="5" y="2" width="14" height="20" rx="2" ry="2" />
          <line x1="12" y1="18" x2="12.01" y2="18" />
        </svg>
      ),
    },
    {
      id: 'commercial',
      title: 'Commercial Service',
      description:
        'Roll-up, sectional, and fire-rated commercial doors \u2014 retail, warehouse, and fleet.',
      icon: (
        <svg
          aria-hidden="true"
          focusable="false"
          width="32"
          height="32"
          viewBox="0 0 24 24"
          fill="none"
          stroke="#f97316"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <rect x="2" y="7" width="20" height="14" rx="2" ry="2" />
          <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
        </svg>
      ),
    },
    {
      id: 'emergency',
      title: '24/7 Emergency',
      description:
        "Garage won\u2019t open or close? We respond in under 60 minutes, any hour.",
      icon: (
        <svg
          aria-hidden="true"
          focusable="false"
          width="32"
          height="32"
          viewBox="0 0 24 24"
          fill="none"
          stroke="#f97316"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <circle cx="12" cy="12" r="10" />
          <polyline points="12 6 12 12 16 14" />
        </svg>
      ),
    },
    {
      id: 'service-area',
      title: 'Service Area',
      description: allCities,
      icon: (
        <svg
          aria-hidden="true"
          focusable="false"
          width="32"
          height="32"
          viewBox="0 0 24 24"
          fill="none"
          stroke="#f97316"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
          <circle cx="12" cy="10" r="3" />
        </svg>
      ),
    },
  ]

  return (
    <section className="py-8 lg:py-12">
      <div className="max-w-screen-xl mx-auto px-4 lg:px-8">
        <h2 className="font-heading text-2xl font-bold text-text-primary mb-8">
          Our Services
        </h2>
        {/* D-11: 2-col desktop / 1-col mobile */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {services.map((service) => (
            <div
              key={service.id}
              className="bg-surface p-6 rounded-lg border-t-2 border-t-transparent hover:border-t-accent transition-colors duration-150"
            >
              <div className="mb-4">{service.icon}</div>
              <h3 className="font-heading text-2xl font-bold text-text-primary mb-2">
                {service.title}
              </h3>
              <p className="text-base text-text-muted">{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
