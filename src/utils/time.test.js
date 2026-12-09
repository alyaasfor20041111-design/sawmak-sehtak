import { describe, expect, it } from 'vitest'
import { HOUR, MINUTE, dayLabel, dayPeriod, formatClock, formatDuration, formatTime, hoursLabel } from './time'

const at = (d, h, m = 0) => new Date(2026, 11, d, h, m).getTime()

describe('time', () => {
  it('formats a running clock', () => {
    expect(formatClock(10 * HOUR + 24 * MINUTE + 59_000)).toBe('10:24')
    expect(formatClock(-5)).toBe('00:00')
  })

  it('formats durations', () => {
    expect(formatDuration(5 * HOUR + 36 * MINUTE)).toBe('5 س 36 د')
    expect(formatDuration(16 * HOUR)).toBe('16 س')
    expect(formatDuration(40 * MINUTE)).toBe('40 د')
  })

  it('formats 12-hour times and periods', () => {
    expect(formatTime(at(8, 20))).toBe('8:00')
    expect(formatTime(at(9, 0, 5))).toBe('12:05')
    expect(dayPeriod(at(8, 20))).toBe('مساءً')
    expect(dayPeriod(at(9, 12))).toBe('ظهراً')
    expect(dayPeriod(at(9, 7))).toBe('صباحاً')
  })

  it('labels days relative to now', () => {
    const now = at(9, 6, 24)
    expect(dayLabel(at(8, 20), now)).toBe('أمس')
    expect(dayLabel(at(9, 12), now)).toBe('اليوم')
    expect(dayLabel(at(10, 1), now)).toBe('غداً')
  })

  it('uses the right word for hours', () => {
    expect(hoursLabel(8)).toBe('8 ساعات')
    expect(hoursLabel(16)).toBe('16 ساعة')
  })
})
