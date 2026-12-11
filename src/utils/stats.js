import { HOUR, isSameDay, startOfDayTs } from './time'
import { fastDuration, isComplete } from './fasting'
import { weekDays } from './history'

const DAY = 24 * HOUR

export const RANGES = [
  { id: 'week', label: 'أسبوع' },
  { id: 'month', label: 'شهر' },
  { id: 'all', label: 'كل الوقت' },
]

export function rangeStart(range, now) {
  if (range === 'week') return weekDays(now)[0]
  if (range === 'month') {
    const d = new Date(now)
    return new Date(d.getFullYear(), d.getMonth(), 1).getTime()
  }
  return 0
}

export const fastsSince = (history, from) => history.filter((f) => f.end >= from)

export function summarize(fasts) {
  const hours = fasts.map((f) => fastDuration(f) / HOUR)
  const total = hours.reduce((sum, h) => sum + h, 0)
  return {
    count: fasts.length,
    completed: fasts.filter(isComplete).length,
    totalHours: total,
    averageHours: fasts.length ? total / fasts.length : 0,
    longest: fasts.length ? fasts.reduce((a, b) => (fastDuration(b) > fastDuration(a) ? b : a)) : null,
    shortest: fasts.length ? fasts.reduce((a, b) => (fastDuration(b) < fastDuration(a) ? b : a)) : null,
  }
}

export function streak(history, now) {
  const completeOn = (day) => history.some((f) => isComplete(f) && isSameDay(f.end, day))
  let day = startOfDayTs(now)
  if (!completeOn(day)) day -= DAY
  let count = 0
  while (completeOn(day)) {
    count += 1
    day = new Date(day - 12 * HOUR).setHours(0, 0, 0, 0)
  }
  return count
}

export function monthDays(now) {
  const d = new Date(now)
  const count = new Date(d.getFullYear(), d.getMonth() + 1, 0).getDate()
  return Array.from({ length: count }, (_, i) => new Date(d.getFullYear(), d.getMonth(), i + 1).getTime())
}

const decimal = new Intl.NumberFormat('en', { maximumFractionDigits: 1 })

export const formatHours = (hours) => decimal.format(hours)
