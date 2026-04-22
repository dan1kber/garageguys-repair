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
      // ANALYTICS-02: GA4 conversion event — optional chain guards against gtag not yet loaded (RESEARCH.md Pitfall 1)
      window.gtag?.('event', 'generate_lead', { service_type: data.serviceType })
      setSubmitted(true)
    } catch {
      setServerError('Something went wrong. Please call us directly.')
    }
  }

  // FORM-05: Replace form inline with thank-you — no redirect, no reload (D-02)
  if (submitted) {
    return (
      <div className="bg-surface border border-[#334155] rounded-lg p-6 lg:p-8">
        {/* D-03 thank-you copy — exact wording locked */}
        <p className="font-heading text-xl font-bold text-text-primary">
          Thanks! We&apos;ll call you back within 1 hour.
        </p>
        <p className="text-sm text-text-muted mt-2">
          Need us sooner?{' '}
          {/* CLAUDE.md rule: all phone numbers must be tel: links */}
          <a href={`tel:${BUSINESS.phone}`} className="text-accent underline">
            {BUSINESS.phoneDisplay}
          </a>
        </p>
      </div>
    )
  }

  return (
    <div className="bg-surface border border-[#334155] rounded-lg p-6 lg:p-8">
      {/* FORM-02: headline — exact wording locked */}
      <p className="font-heading text-xl font-bold text-text-primary">
        Get a Free Estimate — We Call You Back Within 1 Hour
      </p>
      <form onSubmit={handleSubmit(onSubmit)} className="mt-4 space-y-4" noValidate>

        {/* FORM-01 field 1: Full Name */}
        <div>
          <label htmlFor="name" className="block text-sm text-text-muted mb-1">Full Name</label>
          <input
            id="name"
            type="text"
            autoComplete="name"
            {...register('name')}
            className="w-full bg-[#0f172a] border border-[#334155] rounded px-3 py-2 text-text-primary placeholder:text-text-muted focus:outline-none focus:ring-2 focus:ring-accent"
            placeholder="John Smith"
          />
          {/* D-04: per-field error below input, in red */}
          {errors.name && (
            <p className="text-[#ef4444] text-xs mt-1" role="alert">{errors.name.message}</p>
          )}
        </div>

        {/* FORM-01 field 2: Phone Number */}
        <div>
          <label htmlFor="phone" className="block text-sm text-text-muted mb-1">Phone Number</label>
          <input
            id="phone"
            type="tel"
            autoComplete="tel"
            {...register('phone')}
            className="w-full bg-[#0f172a] border border-[#334155] rounded px-3 py-2 text-text-primary placeholder:text-text-muted focus:outline-none focus:ring-2 focus:ring-accent"
            placeholder="(213) 555-1234"
          />
          {errors.phone && (
            <p className="text-[#ef4444] text-xs mt-1" role="alert">{errors.phone.message}</p>
          )}
        </div>

        {/* FORM-01 field 3: Service Type dropdown */}
        <div>
          <label htmlFor="serviceType" className="block text-sm text-text-muted mb-1">Service Type</label>
          <select
            id="serviceType"
            {...register('serviceType')}
            defaultValue=""
            className="w-full bg-[#0f172a] border border-[#334155] rounded px-3 py-2 text-text-primary focus:outline-none focus:ring-2 focus:ring-accent"
          >
            <option value="" disabled>Select a service…</option>
            {/* D-01: ORDER IS LOCKED — Emergency first */}
            {SERVICE_OPTIONS.map((option) => (
              <option key={option} value={option}>{option}</option>
            ))}
          </select>
          {errors.serviceType && (
            <p className="text-[#ef4444] text-xs mt-1" role="alert">{errors.serviceType.message}</p>
          )}
        </div>

        {/* FORM-03: action-oriented label; FORM-04: disabled + loading text during isSubmitting */}
        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full bg-accent text-white font-bold py-3 px-6 rounded hover:bg-orange-600 transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
        >
          {isSubmitting ? 'Sending…' : 'Get a Free Estimate'}
        </button>

        {serverError && (
          <p className="text-[#ef4444] text-sm text-center" role="alert">{serverError}</p>
        )}
      </form>
    </div>
  )
}
