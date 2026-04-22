// lib/lead-schema.test.ts
// Tests for shared Zod validation schema — all 7 behavioral requirements

import { describe, it, expect } from 'vitest'
import { leadSchema, SERVICE_OPTIONS } from './lead-schema'

describe('leadSchema', () => {
  it('Test 1: valid input normalizes phone and returns success', () => {
    const result = leadSchema.safeParse({
      name: 'Jo',
      phone: '(213) 555-1234',
      serviceType: 'Emergency / 24-7',
    })
    expect(result.success).toBe(true)
    if (result.success) {
      expect(result.data).toEqual({
        name: 'Jo',
        phone: '2135551234',
        serviceType: 'Emergency / 24-7',
      })
    }
  })

  it('Test 2: name too short returns error "Please enter your name."', () => {
    const result = leadSchema.safeParse({
      name: 'J',
      phone: '2135551234',
      serviceType: 'Residential Repair',
    })
    expect(result.success).toBe(false)
    if (!result.success) {
      expect(result.error.flatten().fieldErrors.name).toContain(
        'Please enter your name.'
      )
    }
  })

  it('Test 3: short phone (7 digits) returns error "Please enter a valid US phone number."', () => {
    const result = leadSchema.safeParse({
      name: 'Jo',
      phone: '555-1234',
      serviceType: 'Residential Repair',
    })
    expect(result.success).toBe(false)
    if (!result.success) {
      const flat = result.error.flatten()
      expect(flat.fieldErrors.phone).toContain(
        'Please enter a valid US phone number.'
      )
    }
  })

  it('Test 4: invalid serviceType returns error "Please select a service type."', () => {
    const result = leadSchema.safeParse({
      name: 'Jo',
      phone: '2135551234',
      serviceType: 'Invalid Option',
    })
    expect(result.success).toBe(false)
    if (!result.success) {
      expect(result.error.flatten().fieldErrors.serviceType).toContain(
        'Please select a service type.'
      )
    }
  })

  it('Test 5: name with surrounding spaces is trimmed', () => {
    const result = leadSchema.safeParse({
      name: '  Jo  ',
      phone: '2135551234',
      serviceType: 'Residential Repair',
    })
    expect(result.success).toBe(true)
    if (result.success) {
      expect(result.data.name).toBe('Jo')
    }
  })
})

describe('SERVICE_OPTIONS', () => {
  it('Test 6: Emergency / 24-7 is first (D-01)', () => {
    expect(SERVICE_OPTIONS[0]).toBe('Emergency / 24-7')
  })

  it('Test 7: SERVICE_OPTIONS has exactly 5 elements', () => {
    expect(SERVICE_OPTIONS).toHaveLength(5)
  })
})
