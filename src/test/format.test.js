import { describe, it, expect } from 'vitest'
import { formatCurrency, formatDate, toISODate } from '../utils/format'

describe('formatCurrency', () => {
  it('formats BRL correctly', () => {
    expect(formatCurrency(1234.5)).toMatch(/1\.234,50/)
  })

  it('handles zero', () => {
    expect(formatCurrency(0)).toMatch(/0,00/)
  })

  it('handles string numbers', () => {
    expect(formatCurrency('99.99')).toMatch(/99,99/)
  })
})

describe('toISODate', () => {
  it('returns YYYY-MM-DD from date object', () => {
    const d = new Date('2024-03-15T12:00:00Z')
    // This will be formatted relative to local timezone
    expect(toISODate(d)).toMatch(/^\d{4}-\d{2}-\d{2}$/)
  })

  it('returns empty string for falsy', () => {
    expect(toISODate(null)).toBe('')
    expect(toISODate('')).toBe('')
  })

  it('slices ISO string', () => {
    expect(toISODate('2024-06-01T10:30:00Z')).toBe('2024-06-01')
  })
})
