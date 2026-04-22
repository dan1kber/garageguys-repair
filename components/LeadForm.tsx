'use client'
import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { leadSchema, type LeadFormValues, SERVICE_OPTIONS } from '@/lib/lead-schema'
import { BUSINESS } from '@/lib/business'

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void
  }
}

export default function LeadForm() {
  const [submitted, setSubmitted] = useState(false)
  const [serverError, setServerError] = useState<string | null>(null)

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LeadFormValues>({ resolver: zodResolver(leadSchema) })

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
    return (
      <div className="bg-[#1e293b] border border-[#334155] rounded-xl p-8 text-center">
        <div className="w-14 h-14 rounded-full bg-[#f97316]/20 flex items-center justify-center mx-auto mb-4">
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#f97316" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="20 6 9 17 4 12" />
          </svg>
        </div>
        <p className="font-heading text-2xl font-bold text-white mb-2">
          Thanks! We&apos;ll call you back within 1 hour.
        </p>
        <p className="text-sm text-[#94a3b8]">
          Need us sooner?{' '}
          <a href={`tel:${BUSINESS.phone}`} className="text-[#f97316] font-semibold underline underline-offset-2">
            {BUSINESS.phoneDisplay}
          </a>
        </p>
      </div>
    )
  }

  return (
    <div className="bg-[#0f172a] border border-[#1e3a5f] rounded-xl overflow-hidden shadow-2xl">
      {/* Orange accent header */}
      <div className="bg-[#f97316] px-6 py-4">
        <p className="font-heading text-xl font-bold text-white leading-tight">
          Get a Free Estimate — We Call You Back Within 1 Hour
        </p>
      </div>

      <div className="p-6">
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>

          {/* Full Name */}
          <div>
            <label htmlFor="name" className="block text-xs font-bold uppercase tracking-widest text-[#94a3b8] mb-1.5">Full Name</label>
            <input
              id="name"
              type="text"
              autoComplete="name"
              {...register('name')}
              className="w-full bg-[#1e293b] border border-[#334155] rounded-lg px-4 py-3 text-white placeholder:text-[#475569] focus:outline-none focus:border-[#f97316] focus:ring-1 focus:ring-[#f97316] transition-colors text-sm"
              placeholder="John Smith"
            />
            {errors.name && (
              <p className="text-[#ef4444] text-xs mt-1" role="alert">{errors.name.message}</p>
            )}
          </div>

          {/* Phone Number */}
          <div>
            <label htmlFor="phone" className="block text-xs font-bold uppercase tracking-widest text-[#94a3b8] mb-1.5">Phone Number</label>
            <input
              id="phone"
              type="tel"
              autoComplete="tel"
              {...register('phone')}
              className="w-full bg-[#1e293b] border border-[#334155] rounded-lg px-4 py-3 text-white placeholder:text-[#475569] focus:outline-none focus:border-[#f97316] focus:ring-1 focus:ring-[#f97316] transition-colors text-sm"
              placeholder="(213) 555-1234"
            />
            {errors.phone && (
              <p className="text-[#ef4444] text-xs mt-1" role="alert">{errors.phone.message}</p>
            )}
          </div>

          {/* Service Type */}
          <div>
            <label htmlFor="serviceType" className="block text-xs font-bold uppercase tracking-widest text-[#94a3b8] mb-1.5">Service Type</label>
            <select
              id="serviceType"
              {...register('serviceType')}
              defaultValue=""
              className="w-full bg-[#1e293b] border border-[#334155] rounded-lg px-4 py-3 text-white focus:outline-none focus:border-[#f97316] focus:ring-1 focus:ring-[#f97316] transition-colors text-sm"
            >
              <option value="" disabled>Select a service…</option>
              {SERVICE_OPTIONS.map((option) => (
                <option key={option} value={option}>{option}</option>
              ))}
            </select>
            {errors.serviceType && (
              <p className="text-[#ef4444] text-xs mt-1" role="alert">{errors.serviceType.message}</p>
            )}
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full bg-[#f97316] hover:bg-[#ff8a3d] text-white font-bold text-sm uppercase tracking-wider py-4 px-6 rounded-lg transition-all duration-150 cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed shadow-lg hover:shadow-[0_6px_20px_rgba(249,115,22,0.4)] hover:-translate-y-px"
          >
            {isSubmitting ? 'Sending…' : '⚡ Get a Free Estimate'}
          </button>

          {serverError && (
            <p className="text-[#ef4444] text-sm text-center" role="alert">{serverError}</p>
          )}
        </form>

        {/* Availability strip */}
        <div className="mt-4 bg-[#1e293b] border border-[#334155] rounded-lg px-4 py-3 flex items-center gap-3">
          <span className="relative flex h-2.5 w-2.5 shrink-0">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#f97316] opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#f97316]"></span>
          </span>
          <span className="text-xs font-bold uppercase tracking-wider text-[#94a3b8]">Technicians available in your area today</span>
        </div>
      </div>
    </div>
  )
}
