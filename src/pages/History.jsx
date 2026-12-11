import { useState } from 'react'
import { IconPlus } from '@tabler/icons-react'
import PageHeader from '../components/ui/PageHeader'
import WeekStrip from '../components/history/WeekStrip'
import MonthCalendar from '../components/history/MonthCalendar'
import FastItem from '../components/history/FastItem'
import FastDialog from '../components/history/FastDialog'
import EmptyHistory from '../components/history/EmptyHistory'
import useNow from '../hooks/useNow'
import { useFasting } from '../store/FastingProvider'
import { formatMonth } from '../utils/time'

export default function History() {
  const now = useNow(60_000)
  const { state } = useFasting()
  const [dialog, setDialog] = useState(null)
  const fasts = [...state.history].reverse()

  const addButton = (
    <button
      type="button"
      onClick={() => setDialog({ fast: null })}
      aria-label="إضافة صيام"
      className="flex items-center gap-2 rounded-2xl bg-accent p-3 font-medium text-accent-ink transition hover:brightness-110 lg:px-5"
    >
      <IconPlus size={22} stroke={2.2} />
      <span className="hidden lg:inline">إضافة صيام</span>
    </button>
  )

  return (
    <>
      <PageHeader title="السجل" subtitle={formatMonth(now)} action={addButton} />
      {fasts.length === 0 ? (
        <EmptyHistory />
      ) : (
        <div className="grid grid-cols-[minmax(0,1fr)] items-start gap-5 lg:grid-cols-[24rem_minmax(0,1fr)]">
          <div className="lg:hidden">
            <WeekStrip history={state.history} now={now} />
          </div>
          <div className="hidden lg:block">
            <MonthCalendar history={state.history} now={now} />
          </div>
          <section aria-label="الصيامات" className="rounded-3xl border border-line bg-surface px-4 lg:px-6">
            <ul className="stagger">
              {fasts.map((fast) => (
                <FastItem key={fast.id} fast={fast} onEdit={(f) => setDialog({ fast: f })} />
              ))}
            </ul>
          </section>
        </div>
      )}
      <p className="mt-5 text-center text-sm text-muted">نسيت تسجيل صيام؟ أضفه يدوياً من زر +، أو عدّل أي صيام من أيقونة القلم.</p>
      {dialog && <FastDialog key={dialog.fast?.id ?? 'new'} fast={dialog.fast} open onClose={() => setDialog(null)} />}
    </>
  )
}
