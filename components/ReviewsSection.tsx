// Server Component — no 'use client'
export default function ReviewsSection() {
  const reviews = [
    {
      quote: 'Called at 8am, tech was at our place by 10. Fixed the torsion spring and we were good to go. Fair price, no upsell.',
      name: 'Marcus T.',
      neighborhood: 'Silver Lake',
      initial: 'M',
    },
    {
      quote: 'Replaced our opener and the panel after it got hit. Did it in one visit. Highly recommend for anyone in the OC.',
      name: 'Jennifer R.',
      neighborhood: 'Irvine',
      initial: 'J',
    },
    {
      quote: 'Fast, clean, and honest. Quoted the job over the phone and stuck to it. Will use again.',
      name: 'David M.',
      neighborhood: 'Torrance',
      initial: 'D',
    },
  ]

  return (
    <section className="bg-[#1a2744] py-16 lg:py-24">
      <div className="max-w-screen-xl mx-auto px-4 lg:px-8">
        <div className="mb-12">
          <p className="text-[#f97316] text-xs font-bold uppercase tracking-[0.2em] mb-3">Social Proof</p>
          <h2 className="font-heading text-3xl lg:text-4xl font-bold text-white">What Our Customers Say</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {reviews.map((review) => (
            <div key={review.name} className="bg-[#0f172a] border border-[#1e3a5f] rounded-xl p-6 flex flex-col">
              {/* Yellow stars — matching design kit */}
              <div aria-hidden="true" className="flex gap-0.5 mb-4">
                {[1,2,3,4,5].map((i) => (
                  <svg key={i} width="18" height="18" viewBox="0 0 24 24" fill="#F5B800" aria-hidden="true">
                    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                  </svg>
                ))}
              </div>
              <blockquote className="text-[#cbd5e1] text-sm italic leading-relaxed flex-1 mb-5">
                &ldquo;{review.quote}&rdquo;
              </blockquote>
              {/* Reviewer with avatar initial circle */}
              <div className="flex items-center gap-3 pt-4 border-t border-[#1e3a5f]">
                <div className="w-9 h-9 rounded-full bg-[#f97316] flex items-center justify-center font-heading text-white font-bold text-base shrink-0">
                  {review.initial}
                </div>
                <div>
                  <p className="text-white text-sm font-semibold leading-tight">{review.name}</p>
                  <p className="text-[#64748b] text-xs">{review.neighborhood}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
