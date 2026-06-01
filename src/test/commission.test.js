import { describe, it, expect } from 'vitest'

// Pure commission calculation logic mirrored from backend
function applyCommissionRule(percentage, rule) {
  if (!rule) return percentage
  return Math.max(rule.min, Math.min(rule.max, percentage))
}

function calculateItemCommission(quantity, unitPrice, percentage) {
  return quantity * unitPrice * (percentage / 100)
}

function calculateSaleTotal(items) {
  return items.reduce((sum, { quantity, unit_price }) => sum + quantity * unit_price, 0)
}

describe('applyCommissionRule', () => {
  const rule = { min: 3, max: 5 }

  it('returns original when no rule', () => {
    expect(applyCommissionRule(7, null)).toBe(7)
  })

  it('clamps percentage above max', () => {
    expect(applyCommissionRule(10, rule)).toBe(5)
  })

  it('clamps percentage below min', () => {
    expect(applyCommissionRule(1, rule)).toBe(3)
  })

  it('leaves value unchanged when within range', () => {
    expect(applyCommissionRule(4, rule)).toBe(4)
  })
})

describe('calculateItemCommission', () => {
  it('calculates correctly: 2 × R$100 × 5% = R$10', () => {
    expect(calculateItemCommission(2, 100, 5)).toBeCloseTo(10)
  })

  it('returns 0 for 0% commission', () => {
    expect(calculateItemCommission(3, 50, 0)).toBe(0)
  })
})

describe('calculateSaleTotal', () => {
  it('sums item subtotals', () => {
    const items = [
      { quantity: 2, unit_price: 15.90 },
      { quantity: 10, unit_price: 2.50 },
    ]
    expect(calculateSaleTotal(items)).toBeCloseTo(2 * 15.90 + 10 * 2.50)
  })

  it('returns 0 for empty list', () => {
    expect(calculateSaleTotal([])).toBe(0)
  })
})
