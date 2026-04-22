// Server Component — no 'use client'
export default function TrustBar() {
  const items = [
    { emoji: '🏆', stat: '12+', label: 'Years in Business' },
    { emoji: '⭐', stat: '4.9', label: '312 Google Reviews' },
    { emoji: '⚡', stat: 'Same-Day', label: 'Service Available' },
    { emoji: '🛡️', stat: '24/7', label: 'Emergency Calls' },
  ]

  return (
    <div className="bg-[#1a2744] border-y border-[#1e3a5f]">
      <div className="max-w-screen-xl mx-auto px-4 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 divide-x divide-[#1e3a5f]">
          {items.map((item) => (
            <div key={item.stat} className="flex items-center gap-3 py-5 px-6">
              <span className="text-2xl">{item.emoji}</span>
              <div>
                <p className="font-heading text-xl font-bold text-[#f97316] leading-tight">{item.stat}</p>
                <p className="text-xs text-[#64748b]">{item.label}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
