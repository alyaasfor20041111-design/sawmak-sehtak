import { IconPencil } from '@tabler/icons-react'
import Chip from '../ui/Chip'
import { fastDuration, isComplete } from '../../utils/fasting'
import { formatDate, formatDuration, formatTime, shortPeriod } from '../../utils/time'

const time = (t) => `${formatTime(t)} ${shortPeriod(t)}`

export default function FastItem({ fast, onEdit }) {
  return (
    <li className="flex items-center gap-3 border-b border-line py-4 last:border-0">
      <div className="min-w-0 flex-1">
        <p className="font-medium">{formatDate(fast.end)}</p>
        <p className="text-sm whitespace-nowrap text-muted">
          {time(fast.start)} ← {time(fast.end)}
        </p>
      </div>
      <div className="flex flex-col items-end gap-1 sm:flex-row sm:items-center sm:gap-3">
        <span className="font-num text-xl whitespace-nowrap">{formatDuration(fastDuration(fast))}</span>
        {isComplete(fast) ? (
          <Chip className="py-1 text-xs sm:py-1.5 sm:text-sm">مكتمل</Chip>
        ) : (
          <span className="rounded-full border border-line px-3 py-1 text-xs whitespace-nowrap text-muted sm:py-1.5 sm:text-sm">لم يكتمل</span>
        )}
      </div>
      {onEdit && (
        <button type="button" onClick={() => onEdit(fast)} aria-label={`تعديل صيام ${formatDate(fast.end)}`} className="grid size-10 shrink-0 place-items-center rounded-full text-muted hover:bg-surface-2 hover:text-ink">
          <IconPencil size={18} stroke={1.8} />
        </button>
      )}
    </li>
  )
}
