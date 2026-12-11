import { useState } from 'react'
import Dialog from '../ui/Dialog'
import Button from '../ui/Button'
import { useFasting } from '../../store/FastingProvider'
import { validateFast } from '../../utils/history'
import { HOUR, formatDuration, fromInputValue, toInputValue } from '../../utils/time'

function Field({ label, value, onChange, max }) {
  return (
    <label className="flex flex-col gap-1.5">
      <span className="text-sm text-muted">{label}</span>
      <input type="datetime-local" value={value} max={max} onChange={(e) => onChange(e.target.value)} className="rounded-2xl bg-surface-2 px-4 py-3 font-num text-lg" />
    </label>
  )
}

export default function FastDialog({ fast, open, onClose }) {
  const { state, dispatch } = useFasting()
  const now = Date.now()
  const initial = fast ?? { start: now - (state.plan.fast + 1) * HOUR, end: now - HOUR, goal: state.plan.fast }
  const [start, setStart] = useState(toInputValue(initial.start))
  const [end, setEnd] = useState(toInputValue(initial.end))
  const [confirmDelete, setConfirmDelete] = useState(false)

  const draft = { ...initial, start: fromInputValue(start), end: fromInputValue(end) }
  const error = validateFast(draft, state.history, state.active, now)

  const save = () => {
    dispatch({ type: 'saveFast', fast: draft })
    onClose()
  }
  const remove = () => {
    dispatch({ type: 'deleteFast', id: fast.id })
    onClose()
  }

  return (
    <Dialog open={open} title={fast ? 'تعديل الصيام' : 'إضافة صيام'} onClose={onClose}>
      <Field label="بدأ" value={start} onChange={setStart} max={toInputValue(now)} />
      <Field label="انتهى" value={end} onChange={setEnd} max={toInputValue(now)} />
      <p role="status" className={`rounded-2xl border px-4 py-3 text-sm ${error ? 'border-red-400/50 text-red-700 dark:text-red-300' : 'border-line'}`}>
        {error ?? (
          <>
            المدة: <span className="font-num text-lg">{formatDuration(draft.end - draft.start)}</span> من هدف {draft.goal} ساعة
          </>
        )}
      </p>
      {confirmDelete ? (
        <div className="flex flex-col gap-3 rounded-3xl border border-line p-4">
          <p className="text-center text-sm">هل تريد حذف هذا الصيام نهائياً؟</p>
          <div className="flex gap-3">
            <Button onClick={remove} className="flex-1">
              نعم، احذفه
            </Button>
            <Button variant="outline" onClick={() => setConfirmDelete(false)} className="flex-1">
              تراجع
            </Button>
          </div>
        </div>
      ) : (
        <div className="flex gap-3">
          <Button onClick={save} disabled={Boolean(error)} className="flex-1 disabled:opacity-40">
            حفظ
          </Button>
          {fast ? (
            <Button variant="outline" onClick={() => setConfirmDelete(true)} className="flex-1">
              حذف
            </Button>
          ) : (
            <Button variant="outline" onClick={onClose} className="flex-1">
              إلغاء
            </Button>
          )}
        </div>
      )}
    </Dialog>
  )
}
