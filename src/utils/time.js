export const MINUTE = 60 * 1000
export const HOUR = 60 * MINUTE

const pad = (n) => String(n).padStart(2, '0')

const dateFormat = new Intl.DateTimeFormat('ar-u-nu-latn', { weekday: 'long', day: 'numeric', month: 'long' })
const weekdayFormat = new Intl.DateTimeFormat('ar-u-nu-latn', { weekday: 'long' })

export function formatClock(ms) {
  const minutes = Math.floor(Math.max(0, ms) / MINUTE)
  return `${pad(Math.floor(minutes / 60))}:${pad(minutes % 60)}`
}

export function formatDuration(ms) {
  const minutes = Math.floor(Math.max(0, ms) / MINUTE)
  const h = Math.floor(minutes / 60)
  const m = minutes % 60
  if (!h) return `${m} د`
  return m ? `${h} س ${m} د` : `${h} س`
}

export function formatTime(timestamp) {
  const date = new Date(timestamp)
  const h = date.getHours()
  return `${h % 12 || 12}:${pad(date.getMinutes())}`
}

export function dayPeriod(timestamp) {
  const h = new Date(timestamp).getHours()
  if (h < 5) return 'ليلاً'
  if (h < 12) return 'صباحاً'
  if (h < 15) return 'ظهراً'
  if (h < 18) return 'عصراً'
  return 'مساءً'
}

const startOfDay = (timestamp) => new Date(timestamp).setHours(0, 0, 0, 0)

export function dayLabel(timestamp, now) {
  const diff = Math.round((startOfDay(timestamp) - startOfDay(now)) / (24 * HOUR))
  if (diff === 0) return 'اليوم'
  if (diff === -1) return 'أمس'
  if (diff === 1) return 'غداً'
  return weekdayFormat.format(timestamp)
}

export const isSameDay = (a, b) => startOfDay(a) === startOfDay(b)

export const formatDate = (timestamp) => dateFormat.format(timestamp)

export const greeting = (timestamp) => (new Date(timestamp).getHours() < 12 ? 'صباح الخير' : 'مساء الخير')

export const hoursWord = (n) => (n >= 3 && n <= 10 ? 'ساعات' : 'ساعة')

export const hoursLabel = (n) => `${n} ${hoursWord(n)}`

export function clockToday(hhmm) {
  const [h, m] = hhmm.split(':').map(Number)
  return new Date().setHours(h, m, 0, 0)
}

export const shortPeriod = (timestamp) => (new Date(timestamp).getHours() < 12 ? 'ص' : 'م')

export const startOfDayTs = startOfDay

const monthFormat = new Intl.DateTimeFormat('ar-u-nu-latn', { month: 'long', year: 'numeric' })

export const formatMonth = (timestamp) => monthFormat.format(timestamp)

export function toInputValue(timestamp) {
  const d = new Date(timestamp)
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`
}

export const fromInputValue = (value) => (value ? new Date(value).getTime() : NaN)
