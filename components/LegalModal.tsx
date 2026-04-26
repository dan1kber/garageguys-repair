'use client'
import { useState } from 'react'
import { BUSINESS } from '@/lib/business'

type Policy = 'privacy' | 'terms'

const CONTENT: Record<Policy, { title: string; body: string }> = {
  privacy: {
    title: 'Privacy Policy',
    body: `Last updated: ${new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}

${BUSINESS.name} ("we", "us", or "our") operates ${BUSINESS.url}. This page informs you of our policies regarding the collection, use, and disclosure of personal data when you use our service.

INFORMATION WE COLLECT
When you submit a request for service through our website, we collect your name, phone number, and ZIP code. We use this information solely to contact you about your service request.

HOW WE USE YOUR INFORMATION
• To call or text you back about your garage door service request
• To send you a callback confirmation
• We do not sell, trade, or share your information with third parties for marketing purposes

COMMUNICATIONS
By submitting our form, you consent to receive a one-time callback or text message from ${BUSINESS.name} regarding your service request. You may opt out at any time by replying STOP or letting us know during the call.

COOKIES
Our website may use basic analytics cookies (Google Analytics) to understand how visitors use our site. No personal information is stored in these cookies.

DATA RETENTION
We retain your contact information only as long as necessary to complete your service request or as required by law.

CONTACT US
If you have questions about this Privacy Policy, contact us at ${BUSINESS.phoneDisplay}.`,
  },
  terms: {
    title: 'Terms of Service',
    body: `Last updated: ${new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}

By using ${BUSINESS.url} and submitting a service request, you agree to the following terms.

SERVICE REQUESTS
Submitting a form on our website is a request for a callback — it does not constitute a binding service agreement. Pricing and scheduling are confirmed during the callback.

ESTIMATES
Free estimates are provided over the phone or on-site. Final pricing may vary based on the actual condition of your garage door system.

AVAILABILITY
We serve Los Angeles and Orange County, CA. Service availability depends on technician availability and location. Same-day service is offered subject to availability.

LIMITATION OF LIABILITY
${BUSINESS.name} is not liable for any indirect, incidental, or consequential damages arising from the use of this website or our services beyond the amount paid for the specific service.

CHANGES TO TERMS
We may update these terms at any time. Continued use of our website constitutes acceptance of the updated terms.

CONTACT
Questions? Call us at ${BUSINESS.phoneDisplay}.`,
  },
}

function Modal({ policy, onClose }: { policy: Policy; onClose: () => void }) {
  const { title, body } = CONTENT[policy]
  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-4"
      onClick={onClose}
    >
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" aria-hidden="true" />
      <div
        className="relative bg-white rounded-2xl shadow-2xl w-full max-w-lg max-h-[80vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100">
          <h2 className="font-heading font-black text-slate-900 text-lg">{title}</h2>
          <button
            onClick={onClose}
            className="w-7 h-7 flex items-center justify-center rounded-full bg-slate-100 hover:bg-slate-200 transition-colors text-slate-500"
            aria-label="Close"
          >
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
              <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
            </svg>
          </button>
        </div>
        {/* Body */}
        <div className="overflow-y-auto px-6 py-5">
          {body.split('\n\n').map((para, i) => (
            <p key={i} className={`text-sm text-slate-600 leading-relaxed mb-3 ${para === para.toUpperCase() && para.length < 60 ? 'font-bold text-slate-900 mt-5 mb-1' : ''}`}>
              {para}
            </p>
          ))}
        </div>
      </div>
    </div>
  )
}

export function LegalLinks() {
  const [open, setOpen] = useState<Policy | null>(null)

  return (
    <>
      <div className="flex items-center gap-3 text-xs text-slate-400">
        <button onClick={() => setOpen('privacy')} className="hover:text-slate-600 underline underline-offset-2 transition-colors">
          Privacy Policy
        </button>
        <span aria-hidden="true">·</span>
        <button onClick={() => setOpen('terms')} className="hover:text-slate-600 underline underline-offset-2 transition-colors">
          Terms of Service
        </button>
      </div>
      {open && <Modal policy={open} onClose={() => setOpen(null)} />}
    </>
  )
}

export function LegalConsent() {
  const [open, setOpen] = useState<Policy | null>(null)

  return (
    <>
      <p className="text-center text-xs text-slate-400 leading-relaxed">
        By submitting you agree to our{' '}
        <button onClick={() => setOpen('privacy')} className="underline underline-offset-2 hover:text-slate-600 transition-colors">
          Privacy Policy
        </button>
        {' '}and{' '}
        <button onClick={() => setOpen('terms')} className="underline underline-offset-2 hover:text-slate-600 transition-colors">
          Terms of Service
        </button>
      </p>
      {open && <Modal policy={open} onClose={() => setOpen(null)} />}
    </>
  )
}
