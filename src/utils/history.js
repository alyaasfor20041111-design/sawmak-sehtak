import { HOUR, isSameDay, startOfDayTs } from './time'
import { isComplete } from './fasting'

export const WEEKDAYS = ['س', 'ح', 'ن', 'ث', 'ر', 'خ', 'ج']

const DAY = 24 * HOUR

const saturdayIndex = (timestamp) => (new Date(timestamp).getDay() + 1) % 7

export function dayStatus(day, history, now) {
  if (startOfDayTs(day) > startOfDayTs(now)) return 'future'
  const fasts = history.filter((f) => isSameDay(f.end, day))
  if (fasts.some(isComplete)) return 'done'
  if (fasts.length) return 'short'
  return isSameDay(day, now) ? 'today' : 'empty'
}

export function weekDays(now) {
  const first = startOfDayTs(now) - saturdayIndex(now) * DAY
  return Array.from({ length: 7 }, (_, i) => new Date(first + i * DAY + 12 * HOUR).setHours(0, 0, 0, 0))
}

export function monthGrid(year, month) {
  const first = new Date(year, month, 1).getTime()
  const days = new Date(year, month + 1, 0).getDate()
  return [...Array(saturdayIndex(first)).fill(null), ...Array.from({ length: days }, (_, i) => new Date(year, month, i + 1).getTime())]
}

const overlaps = (a, b) => a.start < b.end && b.start < a.end

export function validateFast(fast, history, active, now) {
  if (Number.isNaN(fast.start) || Number.isNaN(fast.end)) return 'أدخل وقت البداية والنهاية.'
  if (fast.end <= fast.start) return 'يجب أن تكون النهاية بعد البداية.'
  if (fast.end > now) return 'لا يمكن أن تكون النهاية في المستقبل.'
  if (fast.end - fast.start > 3 * DAY) return 'مدة الصيام أطول من ثلاثة أيام، تأكد من التاريخ.'
  if (active && fast.end > active.start) return 'يتداخل مع الصيام الجاري الآن.'
  if (history.some((f) => f.id !== fast.id && overlaps(f, fast))) return 'يتداخل مع صيام آخر في السجل.'
  return null
}

export function validateStart(start, history, now) {
  if (Number.isNaN(start)) return 'أدخل وقت البداية.'
  if (start > now) return 'لا يمكن أن يبدأ الصيام في المستقبل.'
  if (now - start > 3 * DAY) return 'وقت البداية أقدم من ثلاثة أيام، تأكد من التاريخ.'
  if (history.some((f) => start < f.end)) return 'يتداخل مع آخر صيام في السجل.'
  return null
}
