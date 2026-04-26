// lib/lead-schema.ts
// Shared Zod validation schema — imported by both LeadForm.tsx (client) and app/api/lead/route.ts (server)
// Single source of truth for the form data contract; never duplicate this logic
import { z } from 'zod'

export const SERVICE_OPTIONS = [
  'Emergency / 24-7',
  'Residential Repair',
  'New Door Installation',
  'Opener Repair / Install',
  'Commercial Service',
] as const

export const leadSchema = z.object({
  name: z.string().min(2, 'Please enter your name.').trim(),
  phone: z
    .string()
    .transform((val) => val.replace(/\D/g, ''))
    .pipe(
      z.string().length(10, 'Please enter a valid US phone number.')
    ),
  serviceType: z.enum(SERVICE_OPTIONS, {
    error: 'Please select a service type.',
  }),
  zip: z
    .string()
    .transform((val) => val.trim())
    .pipe(z.string().regex(/^\d{5}$/, 'Please enter a valid 5-digit ZIP code.')),
})

export type LeadFormValues = z.input<typeof leadSchema>   // raw user input type
export type LeadData = z.output<typeof leadSchema>        // normalized output type
