import { useId } from 'react'

const R = 74
const LENGTH = 2 * Math.PI * R
const TICKS = Array.from({ length: 24 }, (_, i) => i)

function Arc({ stroke, progress, className = '' }) {
  return (
    <circle
      cx="100"
      cy="100"
      r={R}
      fill="none"
      stroke={stroke}
      strokeWidth="12"
      strokeLinecap="round"
      strokeDasharray={LENGTH}
      strokeDashoffset={LENGTH * (1 - progress)}
      transform="rotate(-90 100 100)"
      className={`ring-arc transition-[stroke-dashoffset] duration-700 ${className}`}
    />
  )
}

export default function TimerRing({ progress, mode, fastHours, label, children }) {
  const id = useId()
  const lit = (i) => (mode === 'eat' ? i >= fastHours : i < fastHours)

  return (
    <div
      role="progressbar"
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={Math.round(progress * 100)}
      className="relative mx-auto aspect-square w-full max-w-72 lg:max-w-96"
    >
      <svg viewBox="0 0 200 200" className="size-full" aria-hidden="true">
        <defs>
          <linearGradient id={`${id}l`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#9B3550" />
            <stop offset="1" stopColor="#5A1428" />
          </linearGradient>
          <linearGradient id={`${id}d`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#F1CDBB" />
            <stop offset="0.5" stopColor="#D8A48F" />
            <stop offset="1" stopColor="#A8705C" />
          </linearGradient>
        </defs>
        <g transform="translate(100 100)" className="fill-mark">
          {TICKS.map((i) => (
            <rect
              key={i}
              x="-1.3"
              y="-97"
              width="2.6"
              height={i % 6 === 0 ? 9 : 5}
              rx="1.3"
              opacity={lit(i) ? 0.95 : 0.25}
              transform={`rotate(${i * 15})`}
              className="ring-tick"
              style={{ animationDelay: `${i * 25}ms` }}
            />
          ))}
        </g>
        <circle cx="100" cy="100" r={R} fill="none" strokeWidth="12" className="stroke-track" />
        {mode === 'eat' ? (
          <Arc stroke="var(--eat)" progress={progress} />
        ) : (
          <>
            <Arc stroke={`url(#${id}l)`} progress={progress} className="dark:hidden" />
            <Arc stroke={`url(#${id}d)`} progress={progress} className="hidden dark:block" />
          </>
        )}
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center">{children}</div>
    </div>
  )
}
