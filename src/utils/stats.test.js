import { describe, expect, it } from 'vitest'
import { HOUR } from './time'
import { rangeStart, streak, summarize } from './stats'
import { chartBars } from './chartBars'

const at = (d, h, m = 0) => new Date(2026, 11, d, h, m).getTime()
const now = at(9, 6, 24)
const history = [
  { id: 'a', start: at(4, 20), end: at(5, 12, 30), goal: 16 },
  { id: 'b', start: at(5, 20, 30), end: at(6, 10, 10), goal: 16 },
  { id: 'c', start: at(6, 21), end: at(7, 13, 15), goal: 16 },
  { id: 'd', start: at(7, 20), end: at(8, 12, 10), goal: 16 },
]

describe('stats', () => {
  it('summarizes fasts', () => {
    const s = summarize(history)
    expect(s.count).toBe(4)
    expect(s.completed).toBe(3)
    expect(s.totalHours).toBeCloseTo(16.5 + 13 + 40 / 60 + 16.25 + 16 + 10 / 60)
    expect(s.longest.id).toBe('a')
    expect(s.shortest.id).toBe('b')
  })

  it('counts consecutive complete days up to yesterday', () => {
    expect(streak(history, now)).toBe(2)
    expect(streak(history, at(10, 9))).toBe(0)
    expect(streak([], now)).toBe(0)
  })

  it('counts today when its fast is done', () => {
    const today = [...history, { id: 'e', start: at(8, 20), end: at(9, 12, 5), goal: 16 }]
    expect(streak(today, at(9, 15))).toBe(3)
  })

  it('builds one bar per day of the week', () => {
    const bars = chartBars('week', history, { start: at(8, 20) }, now)
    expect(bars).toHaveLength(7)
    expect(bars[0]).toMatchObject({ label: 'س', state: 'done' })
    expect(bars[0].hours).toBeCloseTo(16.5)
    expect(bars[1].state).toBe('short')
    expect(bars[4].state).toBe('live')
    expect(bars[4].hours).toBeCloseTo(10.4)
    expect(bars[5].state).toBe('future')
  })

  it('finds the start of each range', () => {
    expect(new Date(rangeStart('week', now)).getDate()).toBe(5)
    expect(new Date(rangeStart('month', now)).getDate()).toBe(1)
    expect(rangeStart('all', now)).toBe(0)
  })

  it('handles an empty history', () => {
    expect(summarize([]).averageHours).toBe(0)
    expect(summarize([]).longest).toBeNull()
    expect(HOUR).toBe(3600000)
  })
})
