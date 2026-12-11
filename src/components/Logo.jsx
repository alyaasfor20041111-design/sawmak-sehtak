import { useId } from 'react'

const TICKS = Array.from({ length: 24 }, (_, i) => i)

export default function Logo({ size = 48, gold = false, animated = false, className = '' }) {
  const id = useId()
  const fill = gold ? `url(#${id})` : 'currentColor'

  return (
    <svg width={size} height={size} viewBox="0 0 100 100" className={className} aria-hidden="true">
      {gold && (
        <defs>
          <linearGradient id={id} gradientUnits="userSpaceOnUse" x1="-50" y1="-50" x2="50" y2="50">
            <stop offset="0" stopColor="#F1CDBB" />
            <stop offset="0.5" stopColor="#D8A48F" />
            <stop offset="1" stopColor="#A8705C" />
          </linearGradient>
        </defs>
      )}
      <g transform="translate(50 50)" fill={fill}>
        {TICKS.map((i) => (
          <rect
            key={i}
            x="-1.7"
            y="-40"
            width="3.4"
            height={i % 6 === 0 ? 12 : 7}
            rx="1.7"
            opacity={i < 16 ? 1 : 0.28}
            transform={`rotate(${i * 15})`}
            className={animated ? 'ring-tick' : undefined}
            style={animated ? { animationDelay: `${i * 35}ms` } : undefined}
          />
        ))}
        <g className={animated ? 'splash-hand' : undefined}>
          <path d="M0 0V-23" stroke={fill} strokeWidth="3.4" strokeLinecap="round" transform="rotate(232.5)" />
        </g>
        <circle r="4" />
      </g>
    </svg>
  )
}
