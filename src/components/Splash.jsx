import { useEffect, useState } from 'react'
import Logo from './Logo'

const KEY = 'sawmak-splash'

const shouldShow = () => {
  try {
    return !sessionStorage.getItem(KEY) && !matchMedia('(prefers-reduced-motion: reduce)').matches
  } catch {
    return false
  }
}

export default function Splash() {
  const [show] = useState(shouldShow)
  const [stage, setStage] = useState(show ? 'in' : 'done')

  useEffect(() => {
    if (!show) return
    try {
      sessionStorage.setItem(KEY, '1')
    } catch {
      // private mode: the splash may show again next time
    }
    const out = setTimeout(() => setStage('out'), 1700)
    const done = setTimeout(() => setStage('done'), 2200)
    return () => {
      clearTimeout(out)
      clearTimeout(done)
    }
  }, [show])

  if (stage === 'done') return null

  return (
    <div
      aria-hidden="true"
      onClick={() => setStage('done')}
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center gap-4 bg-[radial-gradient(600px_500px_at_50%_42%,#7a2038,#5a1428_55%,#3a0b19)] text-pearl ${stage === 'out' ? 'animate-[splash-out_0.5s_ease_forwards]' : ''}`}
    >
      <Logo size={150} gold animated />
      <p className="animate-[rise_0.6s_cubic-bezier(0.22,1,0.36,1)_0.7s_both] font-display text-4xl leading-normal">صومك صحتك</p>
      <p className="animate-[rise_0.6s_cubic-bezier(0.22,1,0.36,1)_0.9s_both] text-lg text-powder">صيامك المتقطع، بالعربي</p>
    </div>
  )
}
