import type { Metadata } from 'next'
import { BUSINESS, ALL_SERVICE_CITIES } from '@/lib/business'
import HeroSection from '@/components/HeroSection'
import TrustBar from '@/components/TrustBar'
import ServicesSection from '@/components/ServicesSection'
import ReviewsSection from '@/components/ReviewsSection'
import ServiceAreaSection from '@/components/ServiceAreaSection'
import StickyMobileCTABar from '@/components/StickyMobileCTABar'

// Per D-11: page-level title override — renders as "Garage Door Repair in Los Angeles & Orange County | Garage Guys"
export const metadata: Metadata = {
  title: 'Garage Door Repair in Los Angeles & Orange County',
}

// LocalBusiness JSON-LD schema (SEO-02)
// Per D-03: NO address field — mobile service operation uses areaServed only
// Per D-04: NO licenseNumber field — business has no CA contractor license
// Per D-05: 24/7 hours — all 7 days, opens 00:00, closes 23:59
// Per D-13: rendered as native <script> tag in Server Component — NOT useEffect or next/script
const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'LocalBusiness',
  name: BUSINESS.name,
  telephone: BUSINESS.phone,
  url: BUSINESS.url,
  openingHoursSpecification: [
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: [
        'Monday',
        'Tuesday',
        'Wednesday',
        'Thursday',
        'Friday',
        'Saturday',
        'Sunday',
      ],
      opens: BUSINESS.hours.spec.opens,
      closes: BUSINESS.hours.spec.closes,
    },
  ],
  areaServed: ALL_SERVICE_CITIES.map((city) => ({
    '@type': 'City',
    name: city,
  })),
  serviceType: 'Garage Door Repair',
  priceRange: '$$',
}

export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c'),
        }}
      />
      <main>
        <HeroSection />
        <TrustBar />
        <ServicesSection />
        <ReviewsSection />
        <ServiceAreaSection />
        <StickyMobileCTABar />
      </main>
    </>
  )
}
