'use client'
import { useState, useRef, useEffect } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { leadSchema, type LeadFormValues, SERVICE_OPTIONS } from '@/lib/lead-schema'
import { BUSINESS } from '@/lib/business'

declare global {
  interface Window { gtag?: (...args: unknown[]) => void }
}

function ServiceDropdown({
  value,
  onChange,
  error,
}: {
  value: string
  onChange: (v: string) => void
  error?: string
}) {
  const [open, setOpen] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false)
    }
    document.addEventListener('mousedown', handler)
    return () => document.removeEventListener('mousedown', handler)
  }, [])

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className={`w-full flex items-center justify-between bg-slate-50 border rounded-lg px-4 py-3 text-sm text-left transition-colors focus:outline-none ${
          error
            ? 'border-red-400'
            : open
            ? 'border-[#f97316] ring-1 ring-[#f97316]'
            : 'border-slate-200'
        } ${value ? 'text-slate-900' : 'text-slate-400'}`}
      >
        {value || 'Select a service…'}
        <svg
          width="16" height="16" viewBox="0 0 24 24" fill="none"
          stroke="#64748b" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
          className={`shrink-0 transition-transform duration-150 ${open ? 'rotate-180' : ''}`}
          aria-hidden="true"
        >
          <polyline points="6 9 12 15 18 9" />
        </svg>
      </button>

      {open && (
        <div className="absolute z-50 w-full mt-1 bg-white border border-slate-200 rounded-lg shadow-lg overflow-hidden">
          {SERVICE_OPTIONS.map((option) => (
            <button
              key={option}
              type="button"
              onClick={() => { onChange(option); setOpen(false) }}
              className={`w-full text-left px-4 py-3 text-sm transition-colors hover:bg-orange-50 hover:text-[#f97316] ${
                value === option
                  ? 'bg-orange-50 text-[#f97316] font-semibold'
                  : 'text-slate-700'
              }`}
            >
              {option}
            </button>
          ))}
        </div>
      )}
    </div>
  )
}

export default function LeadForm({ naked = false }: { naked?: boolean }) {
  const [submitted, setSubmitted] = useState(false)
  const [serverError, setServerError] = useState<string | null>(null)

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<LeadFormValues>({ resolver: zodResolver(leadSchema) })

  const serviceType = watch('serviceType') ?? ''

  const onSubmit = async (data: LeadFormValues) => {
    setServerError(null)
    try {
      const res = await fetch('/api/lead', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      })
      if (!res.ok) throw new Error('Server error')
      window.gtag?.('event', 'generate_lead', { service_type: data.serviceType })
      setSubmitted(true)
    } catch {
      setServerError('Something went wrong. Please call us directly.')
    }
  }

  if (submitted) {
    const successContent = (
      <div className="p-8 text-center">
        <div className="w-14 h-14 rounded-full bg-orange-100 flex items-center justify-center mx-auto mb-4">
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#f97316" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="20 6 9 17 4 12" />
          </svg>
        </div>
        <p className="font-heading text-2xl font-bold text-slate-900 mb-2">You&apos;re on the list!</p>
        <p className="text-sm text-slate-600 mb-4">
          A technician will call you within <strong>60 minutes</strong> to confirm.
        </p>
        <p className="text-sm text-slate-500">
          Need us sooner?{' '}
          <a href={`tel:${BUSINESS.phone}`} className="text-[#f97316] font-semibold underline underline-offset-2">
            Call {BUSINESS.phoneDisplay}
          </a>
        </p>
      </div>
    )
    return naked ? successContent : (
      <div className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-xl">{successContent}</div>
    )
  }

  const formContent = (
    <>
      {/* Orange header */}
      <div className="bg-[#f97316] px-6 py-4 relative">
        {naked && (
          <button
            type="button"
            onClick={() => window.dispatchEvent(new Event('close-estimate-modal'))}
            className="absolute top-3 right-4 w-7 h-7 flex items-center justify-center rounded-full bg-white/20 hover:bg-white/30 transition-colors text-white"
            aria-label="Close"
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
              <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
            </svg>
          </button>
        )}
        <p className="font-heading text-sm font-bold text-orange-100 uppercase tracking-widest leading-tight">Get a Free Estimate</p>
        <p className="font-heading text-xl font-bold text-white leading-tight mt-0.5 pr-8">Callback in 60 Minutes or Less</p>
        <div className="flex items-center gap-1.5 mt-2">
          <div className="flex gap-0.5">
            {[1,2,3,4,5].map((i) => (
              <svg key={i} width="14" height="14" viewBox="0 0 24 24" fill="#FFD700" aria-hidden="true">
                <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
              </svg>
            ))}
          </div>
          <span className="text-orange-100 text-xs font-medium">4.9</span>
        </div>
      </div>

      <div className={naked ? 'p-4' : 'p-6'}>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-3" noValidate>

          <div>
            <label htmlFor="name" className="block text-xs font-bold uppercase tracking-widest text-slate-500 mb-1.5">Full Name</label>
            <input
              id="name" type="text" autoComplete="name"
              {...register('name')}
              className="w-full bg-slate-50 border border-slate-200 rounded-lg px-4 py-3 text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-[#f97316] focus:ring-1 focus:ring-[#f97316] transition-colors text-sm"
              placeholder="John Smith"
            />
            {errors.name && <p className="text-[#ef4444] text-xs mt-1" role="alert">{errors.name.message}</p>}
          </div>

          <div>
            <label htmlFor="phone" className="block text-xs font-bold uppercase tracking-widest text-slate-500 mb-1.5">Phone Number</label>
            <input
              id="phone" type="tel" autoComplete="tel"
              {...register('phone')}
              className="w-full bg-slate-50 border border-slate-200 rounded-lg px-4 py-3 text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-[#f97316] focus:ring-1 focus:ring-[#f97316] transition-colors text-sm"
              placeholder="(213) 555-1234"
            />
            {errors.phone && <p className="text-[#ef4444] text-xs mt-1" role="alert">{errors.phone.message}</p>}
          </div>

          <div>
            <label htmlFor="zip" className="block text-xs font-bold uppercase tracking-widest text-slate-500 mb-1.5">ZIP Code</label>
            <input
              id="zip" type="text" inputMode="numeric" autoComplete="postal-code"
              {...register('zip')}
              className="w-full bg-slate-50 border border-slate-200 rounded-lg px-4 py-3 text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-[#f97316] focus:ring-1 focus:ring-[#f97316] transition-colors text-sm"
              placeholder="90210"
              maxLength={5}
            />
            {errors.zip && <p className="text-[#ef4444] text-xs mt-1" role="alert">{errors.zip.message}</p>}
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-widest text-slate-500 mb-1.5">What do you need?</label>
            {/* hidden input so react-hook-form tracks the value */}
            <input type="hidden" {...register('serviceType')} value={serviceType} />
            <ServiceDropdown
              value={serviceType}
              onChange={(v) => setValue('serviceType', v as LeadFormValues['serviceType'], { shouldValidate: true })}
              error={errors.serviceType?.message}
            />
            {errors.serviceType && <p className="text-[#ef4444] text-xs mt-1" role="alert">{errors.serviceType.message}</p>}
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full bg-[#f97316] hover:bg-[#ea6c10] text-white font-black text-base uppercase tracking-wider py-4 px-6 rounded-lg transition-all duration-150 cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed shadow-lg hover:shadow-[0_6px_20px_rgba(249,115,22,0.4)] hover:-translate-y-px"
          >
            {isSubmitting ? 'Sending…' : 'Get My Free Estimate →'}
          </button>

          <p className="text-center text-xs text-slate-400 flex items-center justify-center gap-1.5">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>
            </svg>
            No spam. We only call about your request.
          </p>

          {serverError && <p className="text-[#ef4444] text-sm text-center" role="alert">{serverError}</p>}
        </form>

        <div className="mt-4 space-y-2">
          <div className="bg-green-50 border border-green-100 rounded-lg px-4 py-3 flex items-center gap-3">
            <span className="relative flex h-2.5 w-2.5 shrink-0">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-500 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-green-500"></span>
            </span>
            <span className="text-xs font-bold uppercase tracking-wider text-green-800">Technicians available in your area today</span>
          </div>
          <p className="text-center text-xs text-slate-500">
            Prefer to call?{' '}
            <a href={`tel:${BUSINESS.phone}`} className="text-[#f97316] font-bold underline underline-offset-2">
              {BUSINESS.phoneDisplay}
            </a>
          </p>
        </div>
      </div>
    </>
  )

  return naked ? (
    <div>{formContent}</div>
  ) : (
    <div className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-xl">{formContent}</div>
  )
}
