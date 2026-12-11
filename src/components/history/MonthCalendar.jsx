import { useState } from 'react'
import { IconChevronLeft, IconChevronRight } from '@tabler/icons-react'
import Legend from './Legend'
import { STATUS_LABELS, STATUS_STYLES } from './statusStyles'
import { WEEKDAYS, dayStatus, monthGrid } from '../../utils/history'
import { formatDate, formatMonth } from '../../utils/time'

export default function MonthCalendar({ history, now }) {
  const today = new Date(now)
  const [view, setView] = useState({ year: today.getFullYear(), month: today.getMonth() })
  const move = (by) => setView(({ year, month }) => ({ year: year + Math.floor((month + by) / 12), month: (month + by + 12) % 12 }))
  const isCurrent = view.year === today.getFullYear() && view.month === today.getMonth()

  return (
    <section aria-label="تقويم الشهر" className="rounded-[2rem] border border-line bg-surface p-6">
      <div className="mb-4 flex items-center justify-between">
        <button type="button" onClick={() => move(-1)} aria-label="الشهر السابق" className="grid size-9 place-items-center rounded-full hover:bg-surface-2">
          <IconChevronRight size={20} stroke={1.8} />
        </button>
        <h2 className="font-medium">{formatMonth(new Date(view.year, view.month))}</h2>
        <button type="button" onClick={() => move(1)} disabled={isCurrent} aria-label="الشهر التالي" className="grid size-9 place-items-center rounded-full hover:bg-surface-2 disabled:opacity-30">
          <IconChevronLeft size={20} stroke={1.8} />
        </button>
      </div>
      <div className="grid grid-cols-7 gap-1.5 text-center">
        {WEEKDAYS.map((d) => (
          <span key={d} className="pb-1 text-xs text-muted">
            {d}
          </span>
        ))}
        {monthGrid(view.year, view.month).map((day, i) => {
          if (!day) return <span key={`blank-${i}`} />
          const status = dayStatus(day, history, now)
          return (
            <span
              key={day}
              title={`${formatDate(day)}: ${STATUS_LABELS[status]}`}
              className={`grid h-10 place-items-center rounded-xl font-num text-lg ${STATUS_STYLES[status]}`}
            >
              {new Date(day).getDate()}
            </span>
          )
        })}
      </div>
      <Legend />
    </section>
  )
}
