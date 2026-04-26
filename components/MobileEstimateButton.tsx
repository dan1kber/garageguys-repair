'use client'

interface Props {
  className?: string
  children: React.ReactNode
}

export default function MobileEstimateButton({ className, children }: Props) {
  return (
    <button
      onClick={() => window.dispatchEvent(new Event('open-estimate-modal'))}
      className={className}
    >
      {children}
    </button>
  )
}
