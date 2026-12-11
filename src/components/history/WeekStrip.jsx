import { IconCheck } from '@tabler/icons-react'
import Legend from './Legend'
import { STATUS_LABELS, STATUS_STYLES } from './statusStyles'
import { WEEKDAYS, dayStatus, weekDays } from '../../utils/history'
import { formatDate } from '../../utils/time'

export default function WeekStrip({ history, now }) {
  return (
    <section aria-label="هذا الأسبوع" className="rounded-3xl border border-line bg-surface p-4">
      <ol className="flex justify-between">
        {weekDays(now).map((day, i) => {
          const status = dayStatus(day, history, now)
          return (
            <li key={day} className="flex flex-col items-center gap-1.5 text-xs text-muted">
              {WEEKDAYS[i]}
              <span
                title={`${formatDate(day)}: ${STATUS_LABELS[status]}`}
                className={`grid size-9 place-items-center rounded-full font-num text-base ${STATUS_STYLES[status]}`}
              >
                {status === 'done' ? <IconCheck size={16} stroke={2.6} aria-label={STATUS_LABELS[status]} /> : new Date(day).getDate()}
              </span>
            </li>
          )
        })}
      </ol>
      <Legend />
    </section>
  )
}
