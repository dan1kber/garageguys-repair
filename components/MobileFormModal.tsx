'use client'
import { useEffect, useState } from 'react'
import LeadForm from './LeadForm'

export default function MobileFormModal() {
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const open = () => setOpen(true)
    const close = () => setOpen(false)
    window.addEventListener('open-estimate-modal', open)
    window.addEventListener('close-estimate-modal', close)
    return () => {
      window.removeEventListener('open-estimate-modal', open)
      window.removeEventListener('close-estimate-modal', close)
    }
  }, [])

  if (!open) return null

  return (
    <div
      className="fixed inset-0 z-[100] flex items-end justify-center bg-black/50 backdrop-blur-sm lg:hidden"
      onClick={() => setOpen(false)}
    >
      <div
        className="bg-white rounded-t-2xl w-full max-w-lg overflow-y-auto max-h-[92dvh]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="pb-8">
          <LeadForm naked />
        </div>
      </div>
    </div>
  )
}
