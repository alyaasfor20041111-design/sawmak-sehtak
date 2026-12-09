import { useState } from 'react'
import { IconMinus, IconPlus } from '@tabler/icons-react'
import Dialog from '../ui/Dialog'
import Button from '../ui/Button'
import { CUSTOM_RANGE, planName } from '../../data/plans'
import { hoursLabel } from '../../utils/time'

const HOURS = Array.from({ length: CUSTOM_RANGE.max - CUSTOM_RANGE.min + 1 }, (_, i) => CUSTOM_RANGE.min + i)

function Step({ label, icon: Icon, onClick, disabled }) {
  return (
    <button
      type="button"
      aria-label={label}
      onClick={onClick}
      disabled={disabled}
      className="grid size-13 place-items-center rounded-2xl bg-surface-2 transition hover:brightness-95 disabled:opacity-40"
    >
      <Icon size={22} stroke={2.2} />
    </button>
  )
}

export default function CustomPlan({ open, initial, onClose, onConfirm }) {
  const [fast, setFast] = useState(initial)
  const change = (by) => setFast((h) => Math.min(CUSTOM_RANGE.max, Math.max(CUSTOM_RANGE.min, h + by)))

  return (
    <Dialog open={open} title="خطة مخصّصة" onClose={onClose}>
      <div className="flex items-center justify-between">
        <Step label="زيادة ساعات الصيام" icon={IconPlus} onClick={() => change(1)} disabled={fast === CUSTOM_RANGE.max} />
        <div className="text-center" aria-live="polite">
          <p className="font-num text-6xl leading-tight">{planName(fast)}</p>
          <p className="text-sm text-muted">
            {hoursLabel(fast)} صيام · {hoursLabel(24 - fast)} أكل
          </p>
        </div>
        <Step label="إنقاص ساعات الصيام" icon={IconMinus} onClick={() => change(-1)} disabled={fast === CUSTOM_RANGE.min} />
      </div>
      <div>
        <div className="flex gap-0.5">
          {HOURS.map((h) => (
            <button
              key={h}
              type="button"
              aria-label={hoursLabel(h)}
              onClick={() => setFast(h)}
              className={`h-2.5 flex-1 rounded-sm ${h <= fast ? 'bg-accent' : 'bg-track'}`}
            />
          ))}
        </div>
        <div className="mt-2 flex justify-between text-xs text-muted">
          <span>{hoursLabel(CUSTOM_RANGE.min)}</span>
          <span>{hoursLabel(CUSTOM_RANGE.max)}</span>
        </div>
      </div>
      <p className="text-sm text-muted">ساعات الأكل تُحسب تلقائياً من باقي اليوم.</p>
      <div className="flex gap-3">
        <Button onClick={() => onConfirm(fast)} className="flex-1">
          اعتماد الخطة
        </Button>
        <Button variant="outline" onClick={onClose} className="flex-1">
          إلغاء
        </Button>
      </div>
    </Dialog>
  )
}
