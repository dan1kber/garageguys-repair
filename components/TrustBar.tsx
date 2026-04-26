import { Trophy, Star, Lightning, ShieldCheck } from '@phosphor-icons/react/dist/ssr'

// Server Component — no 'use client'
export default function TrustBar() {
  const items = [
    { Icon: Trophy, stat: '12+', label: 'Years' },
    { Icon: Star, stat: '4.9', label: '312 Reviews' },
    { Icon: Lightning, stat: 'Same-Day', label: 'Service' },
    { Icon: ShieldCheck, stat: '24/7', label: 'Emergency' },
  ]

  return (
    <div className="hidden lg:block bg-[#f97316]">
      <div className="max-w-screen-xl mx-auto px-4 lg:px-8">
        <div className="grid grid-cols-4">
          {items.map(({ Icon, stat, label }) => (
            <div key={label} className="flex flex-col items-center justify-center gap-1.5 py-4 px-2 text-center">
              <Icon size={22} weight="fill" color="white" aria-hidden="true" className="opacity-90" />
              <p className="font-heading font-black text-white text-sm lg:text-xl leading-tight whitespace-nowrap">{stat}</p>
              <p className="text-orange-100 text-[11px] leading-tight whitespace-nowrap">{label}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
