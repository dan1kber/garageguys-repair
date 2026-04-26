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
    <section className="bg-slate-50 py-12 lg:py-24">
      <div className="max-w-screen-xl mx-auto px-4 lg:px-8">
        <div className="mb-8 lg:mb-12">
          <p className="text-[#f97316] text-xs font-bold uppercase tracking-[0.2em] mb-3">Social Proof</p>
          <h2 className="font-heading text-3xl lg:text-4xl font-bold text-slate-900">What Our Customers Say</h2>
        </div>

        {/* Mobile: horizontal snap-scroll carousel. Desktop: 3-col grid */}
        <div className="flex gap-4 overflow-x-auto snap-x snap-mandatory pb-4 lg:pb-0 -mx-4 px-4 lg:mx-0 lg:px-0 lg:grid lg:grid-cols-3 lg:overflow-visible scrollbar-hide">
          {reviews.map((review) => (
            <div
              key={review.name}
              className="flex-none w-[80vw] sm:w-[60vw] lg:w-auto snap-start bg-white border border-slate-200 rounded-xl p-6 flex flex-col shadow-sm"
            >
              <div aria-hidden="true" className="flex gap-0.5 mb-4">
                {[1,2,3,4,5].map((i) => (
                  <svg key={i} width="18" height="18" viewBox="0 0 24 24" fill="#F5B800" aria-hidden="true">
                    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                  </svg>
                ))}
              </div>
              <blockquote className="text-slate-600 text-sm italic leading-relaxed flex-1 mb-5">
                &ldquo;{review.quote}&rdquo;
              </blockquote>
              <div className="flex items-center gap-3 pt-4 border-t border-slate-100">
                <div className="w-9 h-9 rounded-full bg-[#f97316] flex items-center justify-center font-heading text-white font-bold text-base shrink-0">
                  {review.initial}
                </div>
                <div>
                  <p className="text-slate-900 text-sm font-semibold leading-tight">{review.name}</p>
                  <p className="text-slate-400 text-xs">{review.neighborhood}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Swipe hint — mobile only */}
        <p className="mt-3 text-center text-xs text-slate-400 lg:hidden">Swipe to see more →</p>
      </div>
    </section>
  )
}
