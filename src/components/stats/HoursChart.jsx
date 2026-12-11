import { formatHours } from '../../utils/stats'

const BAR = {
  done: 'bg-accent',
  short: 'bg-eat',
  live: 'border-2 border-dashed border-mark',
  none: '',
  future: '',
}

export default function HoursChart({ title, caption, bars, goal, height = 'h-40' }) {
  const max = Math.max(goal + 4, ...bars.map((b) => b.hours))
  const dense = bars.length > 10

  return (
    <section className="rounded-3xl border border-line bg-surface p-5">
      <div className="mb-4 flex items-baseline justify-between gap-3">
        <h2 className="font-medium">{title}</h2>
        {caption && <span className="text-sm text-muted">{caption}</span>}
      </div>
      <div className={`relative ${height}`} role="img" aria-label={`${title}: ${bars.map((b) => `${b.title} ${formatHours(b.hours)} ساعة`).join('، ')}`}>
        <div className="absolute inset-x-0 border-t-[1.5px] border-dashed border-muted/60" style={{ bottom: `${(goal / max) * 100}%` }}>
          <span className="absolute -top-5 end-0 text-xs text-muted">الهدف {goal}</span>
        </div>
        <ol className={`flex h-full items-end ${dense ? 'gap-0.5' : 'gap-1'}`}>
          {bars.map((b) => (
            <li key={b.key} title={`${b.title}: ${formatHours(b.hours)} ساعة`} className="flex h-full flex-1 flex-col justify-end">
              {b.hours > 0 ? (
                <span className={`mx-auto block w-3/5 rounded-md ${BAR[b.state]}`} style={{ height: `${(b.hours / max) * 100}%` }} />
              ) : (
                <span className="mx-auto block h-1.5 w-3/5 rounded-full bg-track" />
              )}
            </li>
          ))}
        </ol>
      </div>
      <ol className={`mt-2 flex ${dense ? 'gap-0.5' : 'gap-1'}`} aria-hidden="true">
        {bars.map((b, i) => (
          <li key={b.key} className="flex-1 text-center text-xs text-muted">
            {!dense || i % 5 === 0 || i === bars.length - 1 ? b.label : ''}
          </li>
        ))}
      </ol>
    </section>
  )
}
