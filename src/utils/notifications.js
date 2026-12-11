import { getStatus } from './fasting'
import { MINUTE, dayPeriod, formatTime, hoursLabel } from './time'

export const REMINDERS = [
  { key: 'start', label: 'بداية الصيام', note: 'عند انتهاء نافذة الأكل' },
  { key: 'end', label: 'نهاية الصيام', note: 'عند الوصول إلى هدفك' },
  { key: 'before', label: 'قبل النهاية بـ30 دقيقة', note: 'لتستعد لأول وجبة' },
]

const at = (t) => `${formatTime(t)} ${dayPeriod(t)}`

export function upcomingEvents(state, now) {
  const status = getStatus(state, now)
  const on = state.notifications
  const events = []

  if (status.mode === 'fast') {
    if (on.end) events.push({ id: `end-${status.start}`, at: status.end, title: 'أتممت صيامك', body: `وصلت إلى ${hoursLabel(state.plan.fast)}. نافذة الأكل مفتوحة الآن.` })
    if (on.before) events.push({ id: `before-${status.start}`, at: status.end - 30 * MINUTE, title: 'باقي نصف ساعة', body: `ينتهي صيامك الساعة ${at(status.end)}.` })
  }
  if (status.mode === 'eat' && on.start) {
    events.push({ id: `start-${status.start}`, at: status.end, title: 'حان وقت الصيام', body: 'انتهت نافذة الأكل. افتح التطبيق لتبدأ الصيام.' })
  }

  return events.filter((e) => e.at > now)
}
