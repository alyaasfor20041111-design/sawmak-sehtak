import { IconCircleCheck, IconClockHour4, IconFlame, IconStopwatch } from '@tabler/icons-react'
import { formatHours } from '../../utils/stats'

export default function StatCards({ summary, streak, className = '' }) {
  const rate = summary.count ? Math.round((summary.completed / summary.count) * 100) : 0
  const cards = [
    { icon: IconFlame, value: streak, label: 'أيام متتالية' },
    { icon: IconClockHour4, value: formatHours(summary.averageHours), label: 'متوسط الساعات' },
    { icon: IconCircleCheck, value: `${rate}%`, label: 'نسبة الإنجاز' },
    { icon: IconStopwatch, value: formatHours(summary.totalHours), label: 'مجموع الساعات' },
  ]

  return (
    <ul className={`stagger grid grid-cols-2 gap-3 ${className}`}>
      {cards.map(({ icon: Icon, value, label }) => (
        <li key={label} className="rounded-3xl border border-line bg-surface p-4">
          <Icon size={20} stroke={1.8} className="text-muted" aria-hidden="true" />
          <p dir="ltr" className="mt-1.5 text-end font-num text-4xl leading-tight text-chip-ink dark:text-powder">
            {value}
          </p>
          <p className="text-sm text-muted">{label}</p>
        </li>
      ))}
    </ul>
  )
}
