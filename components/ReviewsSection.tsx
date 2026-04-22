// Server Component — no 'use client'
// TRUST-02: 3 review excerpts with name, neighborhood, outcome
// D-10: LA-authentic placeholder copy
export default function ReviewsSection() {
  const reviews = [
    {
      quote:
        'Called at 8am, tech was at our place by 10. Fixed the torsion spring and we were good to go. Fair price, no upsell.',
      name: 'Marcus T.',
      neighborhood: 'Silver Lake',
    },
    {
      quote:
        'Replaced our opener and the panel after it got hit. Did it in one visit. Highly recommend for anyone in the OC.',
      name: 'Jennifer R.',
      neighborhood: 'Irvine',
    },
    {
      quote:
        'Fast, clean, and honest. Quoted the job over the phone and stuck to it. Will use again.',
      name: 'David M.',
      neighborhood: 'Torrance',
    },
  ]

  return (
    <section className="py-8 lg:py-12">
      <div className="max-w-screen-xl mx-auto px-4 lg:px-8">
        <h2 className="font-heading text-2xl font-bold text-text-primary mb-8">
          What Our Customers Say
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {reviews.map((review) => (
            <div key={review.name} className="bg-surface p-6 rounded-lg">
              {/* 5-star row — decorative, aria-hidden on container */}
              <div aria-hidden="true" className="flex gap-1 mb-3">
                {[1, 2, 3, 4, 5].map((i) => (
                  <svg
                    key={i}
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="#f97316"
                    aria-hidden="true"
                    focusable="false"
                  >
                    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                  </svg>
                ))}
              </div>
              <blockquote className="text-base text-text-primary italic leading-[1.5] mb-4">
                &ldquo;{review.quote}&rdquo;
              </blockquote>
              <p className="text-sm font-medium text-text-primary">{review.name}</p>
              <p className="text-sm text-text-muted">{review.neighborhood}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
