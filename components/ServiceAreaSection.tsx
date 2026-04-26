import { MapPin, CheckCircle } from '@phosphor-icons/react/dist/ssr'
import { BUSINESS } from '@/lib/business'

// Server Component — no 'use client'
// SVG city coordinates: viewBox 0 0 400 280
// Bounding box: lat 33.58–34.24, lng –118.57 to –117.72
// x = 10 + (lng + 118.57) * 447   y = 10 + (34.24 – lat) * 394
const NEARBY_DOTS = [
  { name: 'Hollywood',     x: 103, y: 76,  anchor: 'start' as const, dx: 6,  dy: -7 },
  { name: 'Beverly Hills', x: 81,  y: 86,  anchor: 'end'   as const, dx: -6, dy: -7 },
  { name: 'Inglewood',     x: 62,  y: 138, anchor: 'start' as const, dx: 6,  dy: 13 },
  { name: 'Compton',       x: 175, y: 171, anchor: 'end'   as const, dx: -6, dy: -7 },
  { name: 'Whittier',      x: 240, y: 155, anchor: 'start' as const, dx: 6,  dy: -7 },
  { name: 'Orange',        x: 322, y: 186, anchor: 'end'   as const, dx: -6, dy: -7 },
]

const SERVICE_DOTS = [
  { name: 'Los Angeles',      x: 156, y: 84,  anchor: 'start' as const, dx: 7,  dy: 4   },
  { name: 'Burbank',          x: 127, y: 33,  anchor: 'start' as const, dx: 7,  dy: -7  },
  { name: 'Glendale',         x: 151, y: 49,  anchor: 'start' as const, dx: 7,  dy: 15  },
  { name: 'Pasadena',         x: 200, y: 46,  anchor: 'start' as const, dx: 7,  dy: 4   },
  { name: 'Santa Monica',     x: 45,  y: 97,  anchor: 'start' as const, dx: 7,  dy: 4   },
  { name: 'Torrance',         x: 113, y: 169, anchor: 'end'   as const, dx: -8, dy: 4   },
  { name: 'Long Beach',       x: 179, y: 195, anchor: 'start' as const, dx: 7,  dy: 4   },
  // OC — stagger labels to avoid overlap
  { name: 'Anaheim',          x: 303, y: 169, anchor: 'start' as const, dx: 7,  dy: -8  },
  { name: 'Garden Grove',     x: 292, y: 194, anchor: 'end'   as const, dx: -8, dy: 14  },
  { name: 'Santa Ana',        x: 323, y: 205, anchor: 'start' as const, dx: 8,  dy: 4   },
  { name: 'Huntington Beach', x: 265, y: 239, anchor: 'end'   as const, dx: -8, dy: -8  },
  { name: 'Irvine',           x: 343, y: 229, anchor: 'start' as const, dx: 7,  dy: 14  },
]


export default function ServiceAreaSection() {
  return (
    <section className="bg-slate-50 py-14 lg:py-20">
      <div className="max-w-screen-xl mx-auto px-4 lg:px-8">

        {/* Header */}
        <div className="mb-8 lg:mb-12">
          <div className="inline-flex items-center gap-2 bg-orange-50 border border-orange-200 rounded-full px-3 py-1.5 mb-4">
            <MapPin size={12} weight="fill" color="#f97316" aria-hidden="true" />
            <span className="text-[#f97316] text-[11px] font-bold uppercase tracking-[0.18em]">Service Area</span>
          </div>
          <h2 className="font-heading text-3xl lg:text-4xl font-black text-slate-900">
            We Come to You —<br className="lg:hidden" />
            <span className="text-[#f97316]"> LA &amp; OC</span>
          </h2>
          <p className="mt-3 text-slate-500 text-sm lg:text-base max-w-md">
            Same-day dispatch across Los Angeles and Orange County. No travel fees within our coverage zone.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-6 lg:gap-8 items-start">

          {/* SVG Map */}
          <div className="lg:col-span-3">
            <div className="rounded-2xl overflow-hidden border border-slate-200 shadow-sm bg-white">
              <svg
                viewBox="0 0 400 280"
                xmlns="http://www.w3.org/2000/svg"
                className="w-full h-auto block"
                aria-label="Map showing Garage Guys service area across Los Angeles and Orange County"
                role="img"
              >
                <defs>
                  <pattern id="dot-grid" x="0" y="0" width="18" height="18" patternUnits="userSpaceOnUse">
                    <circle cx="1.5" cy="1.5" r="0.9" fill="#fed7aa" />
                  </pattern>
                </defs>

                {/* Background */}
                <rect width="400" height="280" fill="#ffffff" />
                <rect width="400" height="280" fill="url(#dot-grid)" />

                {/* Pacific Ocean — orange tint */}
                <path
                  d="M 0 280 L 0 42 C 18 62 33 78 45 97 C 56 120 66 152 68 176 C 69 196 76 215 100 226 C 124 231 150 229 178 210 C 209 216 240 229 263 242 C 286 253 322 263 382 272 L 400 275 L 400 280 Z"
                  fill="#f97316"
                  opacity="0.08"
                />


{/* Nearby city dots — grey, with name */}
                {NEARBY_DOTS.map(({ name, x, y, anchor, dx, dy }) => (
                  <g key={name}>
                    <circle cx={x} cy={y} r="3.5" fill="#94a3b8" />
                  </g>
                ))}

                {/* Orange service-city dots */}
                {SERVICE_DOTS.map(({ name, x, y, anchor, dx, dy }, i) => (
                  <g key={name}>
                    {/* Animated pulse ring */}
                    <circle cx={x} cy={y} r="5" fill="none" stroke="#f97316" strokeWidth="1.5">
                      <animate attributeName="r" from="5" to="14" dur="2.4s" begin={`${(i * 0.2).toFixed(1)}s`} repeatCount="indefinite" />
                      <animate attributeName="stroke-opacity" from="0.6" to="0" dur="2.4s" begin={`${(i * 0.2).toFixed(1)}s`} repeatCount="indefinite" />
                    </circle>
                    {/* Main dot */}
                    <circle cx={x} cy={y} r="5" fill="#f97316" />
                    {/* White centre */}
                    <circle cx={x} cy={y} r="2" fill="white" />
                    {/* Label */}
                    <text
                      x={x + dx}
                      y={y + dy}
                      fontSize="8.5"
                      fontWeight="600"
                      fill="#334155"
                      fontFamily="ui-sans-serif,system-ui"
                      textAnchor={anchor}
                    >
                      {name}
                    </text>
                  </g>
                ))}

                {/* Legend */}
                <g transform="translate(12, 258)">
                  <circle cx="5" cy="5" r="5" fill="#f97316" opacity="0.15" />
                  <circle cx="5" cy="5" r="3.5" fill="#f97316" />
                  <circle cx="5" cy="5" r="1.4" fill="white" />
                  <text x="14" y="9" fontSize="8.5" fill="#94a3b8" fontFamily="ui-sans-serif,system-ui">We service this city</text>
                </g>
                <g transform="translate(130, 258)">
                  <circle cx="5" cy="5" r="3" fill="#cbd5e1" />
                  <text x="14" y="9" fontSize="8.5" fill="#94a3b8" fontFamily="ui-sans-serif,system-ui">Nearby city</text>
                </g>
              </svg>
            </div>

            {/* Pulse chip */}
            <div className="mt-3 flex items-center gap-2">
              <span className="relative flex h-2 w-2 shrink-0">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#f97316] opacity-60" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#f97316]" />
              </span>
              <span className="text-xs font-semibold text-slate-500">Technicians active in your area today</span>
            </div>
          </div>

          {/* Cities list */}
          <div className="lg:col-span-2 space-y-4">
            {[
              { label: 'Los Angeles County', cities: BUSINESS.serviceCities.la },
              { label: 'Orange County', cities: BUSINESS.serviceCities.oc },
            ].map(({ label, cities }) => (
              <div key={label} className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm">
                <div className="flex items-center gap-2 mb-4">
                  <div className="w-6 h-6 rounded-full bg-orange-50 flex items-center justify-center shrink-0">
                    <MapPin size={12} weight="fill" color="#f97316" aria-hidden="true" />
                  </div>
                  <p className="text-xs font-bold uppercase tracking-[0.18em] text-slate-500">{label}</p>
                </div>
                <ul className="grid grid-cols-2 gap-x-3 gap-y-2.5">
                  {cities.map((city) => (
                    <li key={city} className="flex items-start gap-1.5 text-sm text-slate-700 font-medium">
                      <CheckCircle size={13} weight="fill" color="#f97316" aria-hidden="true" className="shrink-0 mt-0.5" />
                      {city}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
            <p className="text-xs text-slate-400 text-center px-2">
              Don&apos;t see your city?{' '}
              <a href={`tel:${BUSINESS.phone}`} className="text-[#f97316] font-bold underline underline-offset-2">
                Call us
              </a>
              {' '}— we likely cover it.
            </p>
          </div>

        </div>
      </div>
    </section>
  )
}
