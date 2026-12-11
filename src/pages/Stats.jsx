import { useState } from 'react'
import { Link } from 'react-router-dom'
import PageHeader from '../components/ui/PageHeader'
import Segmented from '../components/ui/Segmented'
import StatCards from '../components/stats/StatCards'
import HoursChart from '../components/stats/HoursChart'
import RecordCards from '../components/stats/RecordCards'
import useNow from '../hooks/useNow'
import { useFasting } from '../store/FastingProvider'
import { chartBars } from '../utils/chartBars'
import { RANGES, fastsSince, rangeStart, streak, summarize } from '../utils/stats'
import { formatMonth } from '../utils/time'
import Motivation from '../components/timer/Motivation'
import { streakPhrase } from '../data/motivation'

const CHART_TITLES = { week: 'ساعات الصيام هذا الأسبوع', month: 'ساعات الصيام هذا الشهر' }

export default function Stats() {
  const now = useNow(60_000)
  const { state } = useFasting()
  const [range, setRange] = useState('week')
  const summary = summarize(fastsSince(state.history, rangeStart(range, now)))

  const tabs = <Segmented label="الفترة" options={RANGES} value={range} onChange={setRange} />

  if (!state.history.length) {
    return (
      <>
        <PageHeader title="الإحصائيات" subtitle="تقدّمك بالأرقام." />
        <div className="rounded-[2rem] border border-line bg-surface px-6 py-14 text-center">
          <h2 className="font-display text-xl leading-relaxed">لا توجد أرقام بعد</h2>
          <p className="mt-2 text-muted">أكمل أول صيام، وستظهر إحصائياتك هنا.</p>
          <Link to="/" className="mt-5 inline-block rounded-2xl bg-accent px-6 py-3.5 font-medium text-accent-ink transition hover:brightness-110">
            اذهب إلى المؤقت
          </Link>
        </div>
      </>
    )
  }

  return (
    <>
      <PageHeader title="الإحصائيات" subtitle="تقدّمك بالأرقام." action={<div className="hidden w-80 lg:block">{tabs}</div>} />
      <div className="flex flex-col gap-5">
        <div className="lg:hidden">{tabs}</div>
        <Motivation text={streakPhrase(streak(state.history, now))} />
        <StatCards summary={summary} streak={streak(state.history, now)} className="lg:grid-cols-4" />
        {range === 'all' ? (
          <RecordCards summary={summary} className="lg:grid-cols-3" />
        ) : (
          <div className="grid grid-cols-[minmax(0,1fr)] items-start gap-5 lg:grid-cols-[minmax(0,1fr)_18rem]">
            <HoursChart
              title={CHART_TITLES[range]}
              caption={range === 'month' ? formatMonth(now) : null}
              bars={chartBars(range, state.history, state.active, now)}
              goal={state.plan.fast}
              height="h-48 lg:h-64"
            />
            <RecordCards summary={summary} className="lg:grid-cols-1" />
          </div>
        )}
      </div>
    </>
  )
}
