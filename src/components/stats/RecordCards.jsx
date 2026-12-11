import { fastDuration } from '../../utils/fasting'
import { formatDate, formatDuration } from '../../utils/time'

export default function RecordCards({ summary, className = '' }) {
  const cards = [
    { label: 'أطول صيام', value: summary.longest && formatDuration(fastDuration(summary.longest)), note: summary.longest && formatDate(summary.longest.end) },
    { label: 'أقصر صيام', value: summary.shortest && formatDuration(fastDuration(summary.shortest)), note: summary.shortest && formatDate(summary.shortest.end) },
    { label: 'صيامات مكتملة', value: `${summary.completed} من ${summary.count}`, note: 'وصلت فيها لهدفك' },
  ]

  return (
    <ul className={`stagger grid gap-3 sm:grid-cols-3 ${className}`}>
      {cards.map((c) => (
        <li key={c.label} className="rounded-3xl border border-line bg-surface p-4">
          <p className="text-sm text-muted">{c.label}</p>
          <p className="font-num text-3xl leading-tight">{c.value ?? '—'}</p>
          <p className="text-xs text-muted">{c.note}</p>
        </li>
      ))}
    </ul>
  )
}
