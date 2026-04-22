// Server Component — no 'use client'
// TRUST-01: 4.9 ★ (312 Google Reviews)
// TRUST-03: Years in business badge
// D-08: exact stat values; D-09: no license badge
export default function TrustBar() {
  const items = [
    { stat: '12+', label: 'Years In Business' },
    { stat: '4.9 ★', label: '(312 Google Reviews)' },
    { stat: 'Same-Day', label: 'Service Available' },
    { stat: '24/7', label: 'Emergency Calls' },
  ]

  return (
    <div className="bg-surface py-6">
      <div className="max-w-screen-xl mx-auto px-4 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {items.map((item) => (
            <div key={item.stat} className="flex flex-col items-center text-center">
              <span className="text-accent text-2xl font-bold font-heading">{item.stat}</span>
              <span className="text-text-muted text-sm mt-1">{item.label}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
