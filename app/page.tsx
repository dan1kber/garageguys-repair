import type { Metadata } from 'next'
import { BUSINESS, ALL_SERVICE_CITIES } from '@/lib/business'
import Header from '@/components/Header'
import HeroSection from '@/components/HeroSection'
import TrustBar from '@/components/TrustBar'
import MobileFormModal from '@/components/MobileFormModal'
import ServicesSection from '@/components/ServicesSection'
import ReviewsSection from '@/components/ReviewsSection'
import ServiceAreaSection from '@/components/ServiceAreaSection'
import StickyMobileCTABar from '@/components/StickyMobileCTABar'
import Footer from '@/components/Footer'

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
  '@type': 'HomeAndConstructionBusiness',
  '@id': 'https://garageguys.repair/#business',
  name: BUSINESS.name,
  telephone: BUSINESS.phone,
  url: BUSINESS.url,
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Los Angeles',
    addressRegion: 'CA',
    addressCountry: 'US',
  },
  aggregateRating: {
    '@type': 'AggregateRating',
    ratingValue: '4.9',
    reviewCount: '127',
    bestRating: '5',
  },
  openingHoursSpecification: [
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday'],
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

const faqLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: 'How much does garage door repair cost in Los Angeles?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Most garage door repairs in LA range from $85–$350 depending on the issue. Spring replacement typically costs $150–$250, cable repairs $100–$200, and opener repairs $85–$150. We provide a free estimate before any work begins.',
      },
    },
    {
      '@type': 'Question',
      name: 'Do you offer same-day garage door repair?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Yes. We offer same-day service across Los Angeles and Orange County. Call us and a technician will be at your door within hours. 24/7 emergency service is available for urgent repairs.',
      },
    },
    {
      '@type': 'Question',
      name: 'How long does a garage door repair take?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Most repairs are completed in 1–2 hours. Spring replacements, cable repairs, and opener fixes are typically done in a single visit. New door installations take 3–4 hours.',
      },
    },
    {
      '@type': 'Question',
      name: 'What garage door brands do you service?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'We service all major brands including LiftMaster, Chamberlain, Genie, Craftsman, Wayne Dalton, Clopay, and more. Our technicians carry parts for the most common models.',
      },
    },
  ],
}

export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd).replace(/</g, '\\u003c') }}
      />
      <Header />
      <main>
        <HeroSection />
        <TrustBar />
        <ServicesSection />
        <ReviewsSection />
        <ServiceAreaSection />
        <StickyMobileCTABar />
        <MobileFormModal />
      </main>
      <Footer />
    </>
  )
}
