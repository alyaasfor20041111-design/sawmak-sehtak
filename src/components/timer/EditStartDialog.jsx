import { useState } from 'react'
import Dialog from '../ui/Dialog'
import Button from '../ui/Button'
import { useFasting } from '../../store/FastingProvider'
import { validateStart } from '../../utils/history'
import { formatDuration, fromInputValue, toInputValue } from '../../utils/time'

export default function EditStartDialog({ open, onClose }) {
  const { state, dispatch } = useFasting()
  const now = Date.now()
  const [value, setValue] = useState(toInputValue(state.active.start))
  const start = fromInputValue(value)
  const error = validateStart(start, state.history, now)

  const save = () => {
    dispatch({ type: 'editStart', at: start })
    onClose()
  }

  return (
    <Dialog open={open} title="تعديل وقت البدء" onClose={onClose}>
      <p className="text-sm leading-relaxed text-muted">إذا بدأت الصيام قبل أن تضغط «ابدأ»، اكتب الوقت الصحيح هنا.</p>
      <label className="flex flex-col gap-1.5">
        <span className="text-sm text-muted">بدأ الصيام</span>
        <input type="datetime-local" value={value} max={toInputValue(now)} onChange={(e) => setValue(e.target.value)} className="rounded-2xl bg-surface-2 px-4 py-3 font-num text-lg" />
      </label>
      <p role="status" className={`rounded-2xl border px-4 py-3 text-sm ${error ? 'border-red-400/50 text-red-700 dark:text-red-300' : 'border-line'}`}>
        {error ?? (
          <>
            مضى على صيامك: <span className="font-num text-lg">{formatDuration(now - start)}</span>
          </>
        )}
      </p>
      <div className="flex gap-3">
        <Button onClick={save} disabled={Boolean(error)} className="flex-1 disabled:opacity-40">
          حفظ
        </Button>
        <Button variant="outline" onClick={onClose} className="flex-1">
          إلغاء
        </Button>
      </div>
    </Dialog>
  )
}
