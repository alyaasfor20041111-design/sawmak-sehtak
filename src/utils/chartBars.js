import { isComplete } from './fasting'
import { WEEKDAYS, weekDays } from './history'
import { monthDays } from './stats'
import { HOUR, formatDate, isSameDay, startOfDayTs } from './time'

export function chartBars(range, history, active, now) {
  const week = range === 'week'
  const days = week ? weekDays(now) : monthDays(now)
  return days.map((day, i) => {
    const fasts = history.filter((f) => isSameDay(f.end, day))
    const done = fasts.reduce((sum, f) => sum + (f.end - f.start) / HOUR, 0)
    const today = isSameDay(day, now)
    let state = fasts.some(isComplete) ? 'done' : fasts.length ? 'short' : 'none'
    let hours = done
    if (today && active && !fasts.length) {
      state = 'live'
      hours = (now - active.start) / HOUR
    }
    if (startOfDayTs(day) > startOfDayTs(now)) state = 'future'
    return { key: day, label: week ? WEEKDAYS[i] : new Date(day).getDate(), title: formatDate(day), hours, state }
  })
}
