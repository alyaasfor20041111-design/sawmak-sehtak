import { useEffect, useState } from 'react'
import Logo from './Logo'

const KEY = 'sawmak-splash'
const root = document.documentElement

export default function Splash() {
  const [show] = useState(() => root.classList.contains('splash'))
  const [stage, setStage] = useState(show ? 'in' : 'done')

  useEffect(() => {
    root.classList.remove('splash')
    if (!show) return
    try {
      sessionStorage.setItem(KEY, '1')
    } catch {
      // private mode: the splash may show again next time
    }
  }, [show])

  useEffect(() => {
    if (stage === 'done') return
    root.style.overflow = 'hidden'
    return () => {
      root.style.overflow = ''
    }
  }, [stage])

  if (stage === 'done') return null

  return (
    <button
      type="button"
      autoFocus
      aria-label="صومك صحتك، اضغط للمتابعة"
      onClick={() => setStage('out')}
      onAnimationEnd={(e) => e.target === e.currentTarget && stage === 'out' && setStage('done')}
      className={`fixed inset-0 z-[100] flex cursor-pointer flex-col items-center justify-center gap-4 bg-[radial-gradient(600px_500px_at_50%_42%,#7a2038,#5a1428_55%,#3a0b19)] text-pearl outline-none ${stage === 'out' ? 'pointer-events-none animate-[splash-out_0.5s_ease_forwards]' : ''}`}
    >
      <Logo size={150} gold animated />
      <span className="animate-[rise_0.6s_cubic-bezier(0.22,1,0.36,1)_0.7s_both] font-display text-4xl leading-normal">صومك صحتك</span>
      <span className="animate-[rise_0.6s_cubic-bezier(0.22,1,0.36,1)_0.9s_both] text-lg text-powder">صيامك المتقطع، بالعربي</span>
      <span className="absolute inset-x-0 bottom-[max(3rem,env(safe-area-inset-bottom))] animate-[rise_0.6s_cubic-bezier(0.22,1,0.36,1)_1.4s_both] text-base text-powder">
        <span className="inline-block animate-[hint_2s_ease-in-out_2s_infinite]">اضغط للمتابعة</span>
      </span>
    </button>
  )
}
