import { Wrench, Door, GearSix, Buildings, Siren } from '@phosphor-icons/react/dist/ssr'

// Server Component — no 'use client'
export default function ServicesSection() {
  const services = [
    {
      id: 'residential-repair',
      title: 'Residential Repair',
      description: 'Spring, cable, panel, and track repairs. We fix what\u2019s broken, fast.',
      Icon: Wrench,
    },
    {
      id: 'installation',
      title: 'New Door Installation',
      description: 'Full residential garage door installation with same-day scheduling.',
      Icon: Door,
    },
    {
      id: 'opener',
      title: 'Opener Repair & Install',
      description: 'All major opener brands. Belt, chain, and smart openers installed or repaired.',
      Icon: GearSix,
    },
    {
      id: 'commercial',
      title: 'Commercial Service',
      description: 'Roll-up, sectional, and fire-rated commercial doors \u2014 retail, warehouse, and fleet.',
      Icon: Buildings,
    },
    {
      id: 'emergency',
      title: '24/7 Emergency',
      description: "Garage won\u2019t open or close? We respond in under 60 minutes, any hour.",
      Icon: Siren,
    },
  ]

  return (
    <section className="bg-white py-12 lg:py-24">
      <div className="max-w-screen-xl mx-auto px-4 lg:px-8">
        <div className="mb-8 lg:mb-12">
          <p className="text-[#f97316] text-xs font-bold uppercase tracking-[0.2em] mb-3">What We Do</p>
          <h2 className="font-heading text-3xl lg:text-4xl font-bold text-slate-900">Our Services</h2>
        </div>

        {/* Mobile: horizontal icon+text rows. Desktop: 3-col cards */}
        <div className="flex flex-col gap-3 lg:grid lg:grid-cols-3 lg:gap-4">
          {services.map(({ id, title, description, Icon }) => (
            <div
              key={id}
              className="group flex lg:flex-col items-start gap-4 bg-white border border-slate-200 rounded-xl p-4 lg:p-6 hover:border-[#f97316] hover:shadow-[0_8px_32px_rgba(249,115,22,0.12)] transition-all duration-200"
            >
              {/* Icon container — smaller on mobile */}
              <div className="w-10 h-10 lg:w-12 lg:h-12 rounded-xl bg-orange-50 flex items-center justify-center shrink-0 lg:mb-2">
                <Icon size={22} weight="fill" color="#f97316" aria-hidden="true" />
              </div>
              <div>
                <h3 className="font-heading text-sm lg:text-base font-bold uppercase tracking-wide text-slate-900 mb-1">
                  {title}
                </h3>
                <p className="text-xs lg:text-sm text-slate-500 leading-relaxed">{description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
