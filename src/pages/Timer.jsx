import { useCallback, useState } from 'react'
import { Link } from 'react-router-dom'
import { IconCheck, IconChevronLeft, IconDroplet, IconPencil } from '@tabler/icons-react'
import PageHeader from '../components/ui/PageHeader'
import Chip from '../components/ui/Chip'
import TimerRing from '../components/timer/TimerRing'
import TimeCell from '../components/timer/TimeCell'
import TimerActions from '../components/timer/TimerActions'
import useNow from '../hooks/useNow'
import { useFasting } from '../store/FastingProvider'
import StatCards from '../components/stats/StatCards'
import PermissionPrompt from '../components/notifications/PermissionPrompt'
import EditStartDialog from '../components/timer/EditStartDialog'
import Motivation from '../components/timer/Motivation'
import Celebration from '../components/Celebration'
import { phraseFor } from '../data/motivation'
import useNotificationPermission from '../hooks/useNotificationPermission'
import HoursChart from '../components/stats/HoursChart'
import FastItem from '../components/history/FastItem'
import { chartBars } from '../utils/chartBars'
import { fastsSince, rangeStart, streak, summarize } from '../utils/stats'
import { fastDuration, getStatus, isComplete } from '../utils/fasting'
import { HOUR, dayLabel, dayPeriod, formatClock, formatDate, formatDuration, formatTime, greeting, hoursLabel, hoursWord, isSameDay } from '../utils/time'

function RingCenter({ status, plan }) {
  const lines = {
    idle: ['جاهز للبدء', '00:00', `هدفك ${hoursLabel(plan.fast)}`],
    fast: ['وقت الصيام', formatClock(status.elapsed), `من أصل ${hoursLabel(plan.fast)}`],
    eat: ['نافذة الأكل', formatClock(status.remaining), status.remaining > 0 ? 'متبقٍ لبدء الصيام' : 'حان وقت الصيام'],
  }
  const [label, value, note] = lines[status.mode]

  return (
    <>
      <p className="text-sm text-muted lg:text-lg">{label}</p>
      <p dir="ltr" className="font-num text-6xl leading-tight lg:text-7xl">{value}</p>
      <p className="text-sm text-muted lg:text-lg">{note}</p>
      {status.mode === 'fast' && (
        <Chip className="mt-3">
          {status.remaining > 0 ? `متبقٍ ${formatDuration(status.remaining)}` : 'أتممت هدفك'}
        </Chip>
      )}
    </>
  )
}

function Cells({ status, plan, now }) {
  if (status.mode === 'idle') {
    return (
      <>
        <TimeCell label="الصيام" value={plan.fast} note={hoursWord(plan.fast)} />
        <TimeCell label="الأكل" value={plan.eat} note={hoursWord(plan.eat)} />
      </>
    )
  }
  const note = (t) => `${dayPeriod(t)}، ${dayLabel(t, now)}`
  const fast = status.mode === 'fast'
  return (
    <>
      <TimeCell label={fast ? 'بدأ' : 'بدأت'} value={formatTime(status.start)} note={note(status.start)} />
      <TimeCell label={fast ? 'ينتهي' : 'تنتهي'} value={formatTime(status.end)} note={note(status.end)} />
    </>
  )
}

function Note({ status, now }) {
  if (status.mode === 'fast') {
    return (
      <div className="flex items-center gap-2.5 rounded-3xl border border-line bg-surface p-4 text-sm leading-relaxed">
        <IconDroplet size={20} stroke={1.8} className="shrink-0 text-muted" />
        الماء والمشروبات بدون سعرات مسموحة وقت الصيام.
      </div>
    )
  }
  if (status.mode !== 'eat' || !isSameDay(status.last.end, now)) return null

  const duration = fastDuration(status.last)
  return isComplete(status.last) ? (
    <div className="flex items-center gap-2.5 rounded-2xl bg-chip px-4 py-3 text-sm font-medium text-chip-ink">
      <IconCheck size={20} stroke={2.4} className="shrink-0" />
      أتممت {hoursLabel(Math.floor(duration / HOUR))} صيام اليوم
    </div>
  ) : (
    <div className="rounded-2xl border border-line px-4 py-3 text-sm text-muted">
      صمت {formatDuration(duration)} اليوم، أقل من هدفك.
    </div>
  )
}

export default function Timer() {
  const now = useNow()
  const { state, dispatch } = useFasting()
  const { plan } = state
  const status = getStatus(state, now)
  const ringLabel = status.mode === 'eat' ? 'تقدّم نافذة الأكل' : 'تقدّم الصيام'
  const note = <Note status={status} now={now} />
  const [permission, requestPermission] = useNotificationPermission()
  const askNow = status.mode === 'fast' && permission === 'default' && !state.notifyAsked
  const closePrompt = () => dispatch({ type: 'notifyAsked' })
  const [editing, setEditing] = useState(false)
  const [celebrate, setCelebrate] = useState(null)
  const closeCelebration = useCallback(() => setCelebrate(null), [])
  const endFast = () => {
    if (status.remaining <= 0) setCelebrate(Math.floor(status.elapsed / HOUR))
    dispatch({ type: 'end', at: Date.now() })
  }

  return (
    <>
      <PageHeader title={greeting(now)} subtitle={formatDate(now)} action={
          <Link to="/plans" state={{ back: '/' }} aria-label={`تغيير الخطة، الحالية ${plan.fast}:${plan.eat}`} className="rounded-full transition hover:opacity-80">
            <Chip>
              خطة {plan.fast}:{plan.eat}
              <IconChevronLeft size={14} stroke={2} aria-hidden="true" />
            </Chip>
          </Link>
        } />
      <div className="-mt-3 mb-5">
        <Motivation text={phraseFor(status, now)} />
      </div>
      <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,24rem)_minmax(0,1fr)] xl:grid-cols-[30rem_minmax(0,1fr)]">
        <section className="flex flex-col gap-5 lg:rounded-[2rem] lg:border lg:border-line lg:bg-surface lg:p-7">
          {status.mode === 'eat' && <div className="lg:hidden">{note}</div>}
          <TimerRing progress={status.progress ?? 0} mode={status.mode} fastHours={plan.fast} label={ringLabel}>
            <RingCenter status={status} plan={plan} />
          </TimerRing>
          <div className="grid grid-cols-2 gap-3">
            <Cells status={status} plan={plan} now={now} />
          </div>
          {status.mode === 'fast' && <div className="lg:hidden">{note}</div>}
          {status.mode === 'fast' && (
            <button type="button" onClick={() => setEditing(true)} className="-mt-2 flex items-center justify-center gap-1.5 self-center rounded-xl px-3 py-2 text-sm text-muted hover:bg-surface-2 hover:text-ink">
              <IconPencil size={16} stroke={1.8} aria-hidden="true" />
              تعديل وقت البدء
            </button>
          )}
          <TimerActions
            status={status}
            onStart={() => dispatch({ type: 'start', at: Date.now() })}
            onEnd={endFast}
          />
        </section>
        <aside aria-label="ملخص الأسبوع" className="hidden flex-col gap-5 lg:flex">
          {note}
          {state.history.length > 0 && (
            <>
              <StatCards summary={summarize(fastsSince(state.history, rangeStart('week', now)))} streak={streak(state.history, now)} className="xl:grid-cols-4" />
              <HoursChart title="ساعات الصيام هذا الأسبوع" bars={chartBars('week', state.history, state.active, now)} goal={plan.fast} />
              <section className="rounded-3xl border border-line bg-surface px-6 pt-5">
                <div className="flex items-baseline justify-between">
                  <h2 className="font-medium">آخر الصيامات</h2>
                  <Link to="/history" className="text-sm text-muted hover:text-ink">
                    السجل كاملاً ←
                  </Link>
                </div>
                <ul>
                  {[...state.history].reverse().slice(0, 2).map((fast) => (
                    <FastItem key={fast.id} fast={fast} />
                  ))}
                </ul>
              </section>
            </>
          )}
        </aside>
      </div>
      {editing && <EditStartDialog open onClose={() => setEditing(false)} />}
      {celebrate !== null && <Celebration hours={celebrate} onClose={closeCelebration} />}
      <PermissionPrompt open={askNow} onAllow={() => requestPermission().then(closePrompt)} onLater={closePrompt} />
    </>
  )
}
