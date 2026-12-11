import { useEffect } from 'react'
import Logo from './Logo'

const COLORS = ['#F1CDBB', '#D8A48F', '#9B3550', '#EBC9B9', '#C98C78']
const PIECES = Array.from({ length: 36 }, (_, i) => ({
  left: (i * 37) % 100,
  dx: `${((i * 53) % 40) - 20}vw`,
  r: `${(i * 97) % 720}deg`,
  t: `${2.2 + ((i * 7) % 10) / 10}s`,
  d: `${((i * 11) % 6) / 10}s`,
  color: COLORS[i % COLORS.length],
  round: i % 3 === 0,
}))

export default function Celebration({ hours, onClose }) {
  useEffect(() => {
    const timer = setTimeout(onClose, 4000)
    return () => clearTimeout(timer)
  }, [onClose])

  return (
    <div role="status" onClick={onClose} className="fixed inset-0 z-50 grid place-items-center overflow-hidden bg-night/40 px-6">
      {PIECES.map((p, i) => (
        <span
          key={i}
          aria-hidden="true"
          className={`confetti-piece absolute top-0 h-3 w-2 ${p.round ? 'rounded-full' : 'rounded-sm'}`}
          style={{ left: `${p.left}%`, background: p.color, '--dx': p.dx, '--r': p.r, '--t': p.t, '--d': p.d }}
        />
      ))}
      <div className="animate-pop relative flex max-w-sm flex-col items-center gap-2 rounded-[2rem] border border-line bg-bg px-8 py-7 text-center shadow-2xl">
        <div className="grid size-20 place-items-center rounded-3xl bg-wine">
          <Logo size={60} gold animated />
        </div>
        <p className="mt-2 font-display text-2xl leading-relaxed">أتممت صيامك!</p>
        <p className="text-muted">
          <span className="font-num text-xl text-ink">{hours}</span> ساعة من الإصرار. أحسنت، استمتع بنافذة الأكل.
        </p>
      </div>
    </div>
  )
}
