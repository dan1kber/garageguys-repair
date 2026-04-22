import { BUSINESS } from '@/lib/business'

// Server Component — no 'use client'
export default function ServicesSection() {
  const allCities = [
    ...BUSINESS.serviceCities.la,
    ...BUSINESS.serviceCities.oc,
  ].join(', ')

  const services = [
    {
      id: 'residential-repair',
      title: 'Residential Repair',
      description: 'Spring, cable, panel, and track repairs. We fix what\u2019s broken, fast.',
      emoji: '🔧',
    },
    {
      id: 'installation',
      title: 'New Door Installation',
      description: 'Full residential garage door installation with same-day scheduling.',
      emoji: '🚪',
    },
    {
      id: 'opener',
      title: 'Opener Repair & Install',
      description: 'All major opener brands. Belt, chain, and smart openers installed or repaired.',
      emoji: '⚙️',
    },
    {
      id: 'commercial',
      title: 'Commercial Service',
      description: 'Roll-up, sectional, and fire-rated commercial doors \u2014 retail, warehouse, and fleet.',
      emoji: '🏢',
    },
    {
      id: 'emergency',
      title: '24/7 Emergency',
      description: "Garage won\u2019t open or close? We respond in under 60 minutes, any hour.",
      emoji: '🚨',
    },
    {
      id: 'service-area',
      title: 'Service Area',
      description: allCities,
      emoji: '📍',
    },
  ]

  return (
    <section className="bg-[#0f172a] py-16 lg:py-24">
      <div className="max-w-screen-xl mx-auto px-4 lg:px-8">
        <div className="mb-12">
          <p className="text-[#f97316] text-xs font-bold uppercase tracking-[0.2em] mb-3">What We Do</p>
          <h2 className="font-heading text-3xl lg:text-4xl font-bold text-white">Our Services</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {services.map((service) => (
            <div
              key={service.id}
              className="group bg-[#1a2744] border border-[#1e3a5f] rounded-xl p-6 hover:border-[#f97316] hover:shadow-[0_8px_32px_rgba(249,115,22,0.12)] transition-all duration-200 cursor-default"
            >
              <div className="w-12 h-12 rounded-xl bg-[#f97316]/10 flex items-center justify-center mb-4 text-2xl">
                {service.emoji}
              </div>
              <h3 className="font-heading text-base font-bold uppercase tracking-wide text-white mb-2">
                {service.title}
              </h3>
              <p className="text-sm text-[#94a3b8] leading-relaxed">{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
