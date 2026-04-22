// lib/business.ts
// NAP data module — import from here; never hardcode business data elsewhere
// Per CLAUDE.md: this is the single source of truth for name, phone, and service area

export const BUSINESS = {
  name: 'Garage Guys',
  phone: '+14246664148',
  phoneDisplay: '(424) 666-4148',
  url: 'https://garageguys.repair',
  hours: {
    spec: { opens: '00:00', closes: '23:59' }, // Schema.org 24/7 convention — intentional
    display: '24/7',
  },
  serviceCities: {
    la: [
      'Los Angeles',
      'Pasadena',
      'Burbank',
      'Glendale',
      'Santa Monica',
      'Long Beach',
      'Torrance',
    ],
    oc: [
      'Anaheim',
      'Santa Ana',
      'Irvine',
      'Huntington Beach',
      'Garden Grove',
    ],
  },
} as const

// Convenience: flat array of all service cities for JSON-LD areaServed
export const ALL_SERVICE_CITIES = [
  ...BUSINESS.serviceCities.la,
  ...BUSINESS.serviceCities.oc,
] as const
