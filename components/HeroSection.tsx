import Image from 'next/image'

// Server Component — no 'use client'
// CTA-01: H1 with primary keyword
// CTA-03: form placeholder slot above fold on desktop
// CTA-04: next/image with loading="eager" fetchPriority="high"
export default function HeroSection() {
  return (
    <section className="relative min-h-screen lg:min-h-[560px]">
      {/* Background image — fill requires position:relative on parent (above)
          loading="eager" + fetchPriority="high" per CTA-04
          Do NOT use priority prop — deprecated in Next.js 16 */}
      <Image
        src="/hero.jpg"
        alt="Garage door technician performing a spring repair on a residential garage door"
        fill
        className="object-cover"
        loading="eager"
        fetchPriority="high"
        sizes="100vw"
        quality={85}
      />

      {/* Gradient overlay — left darker for text legibility, right semi-transparent for photo
          aria-hidden: purely decorative */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(to right, rgba(15,23,42,0.90) 0%, rgba(15,23,42,0.60) 100%)',
        }}
        aria-hidden="true"
      />

      {/* Content layer — above image and overlay */}
      <div className="relative z-10 max-w-screen-xl mx-auto px-4 lg:px-8 py-16 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">

          {/* Left column: heading + subheading */}
          <div>
            {/* CTA-01: exact H1 text — first heading on page */}
            <h1 className="font-heading text-[28px] lg:text-[40px] font-bold leading-[1.1] text-text-primary">
              Garage Door Repair in Los Angeles &amp; Orange County
            </h1>
            <p className="mt-4 text-base text-text-primary opacity-90">
              Same-day service &middot; Licensed &amp; Insured &middot; 4.9 ★ Google Rating
            </p>
          </div>

          {/* Right column: Phase 2 static form placeholder
              Phase 3 replaces this <div> with <LeadForm /> — keep this slot's dimensions */}
          <div className="bg-surface border border-[#334155] rounded-lg p-6 lg:p-8">
            <p className="font-heading text-xl font-bold text-text-primary">
              Get a Free Estimate
            </p>
            <p className="text-sm text-text-muted mt-1">
              We call you back within 1 hour
            </p>
            {/* Phase 3 lead form slots in here */}
          </div>

        </div>
      </div>
    </section>
  )
}
