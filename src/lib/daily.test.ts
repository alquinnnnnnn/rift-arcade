import { isYesterday, msUntilNextDay, pickDaily, todayKey } from './daily'
import { describe, expect, it } from 'vitest'

describe('daily puzzle', () => {
  const items = Array.from({ length: 170 }, (_, i) => i)

  it('gives everyone the same pick for the same day', () => {
    expect(pickDaily(items, '2026-12-10', 'champion')).toBe(pickDaily(items, '2026-12-10', 'champion'))
  })

  it('changes from day to day', () => {
    const week = ['01', '02', '03', '04', '05', '06', '07'].map((d) => pickDaily(items, `2026-12-${d}`, 'champion'))
    expect(new Set(week).size).toBeGreaterThan(5)
  })

  it('uses UTC dates', () => {
    expect(todayKey(new Date('2026-12-10T23:30:00Z'))).toBe('2026-12-10')
    expect(msUntilNextDay(new Date('2026-12-10T23:00:00Z'))).toBe(60 * 60 * 1000)
  })
})

describe('isYesterday', () => {
  it('is true when the date is the day before today', () => {
    expect(isYesterday('2026-12-11', '2026-12-12')).toBe(true)
  })

  it('is false for the same day, or two days ago', () => {
    expect(isYesterday('2026-12-12', '2026-12-12')).toBe(false)
    expect(isYesterday('2026-12-10', '2026-12-12')).toBe(false)
  })

  it('works across a month boundary', () => {
    expect(isYesterday('2026-11-30', '2026-12-01')).toBe(true)
  })
})