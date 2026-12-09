import { useState } from 'react'
import Button from '../ui/Button'

export default function TimerActions({ status, onStart, onEnd }) {
  const [confirming, setConfirming] = useState(false)

  if (status.mode !== 'fast') {
    return (
      <Button onClick={onStart} className="w-full">
        {status.mode === 'idle' ? 'ابدأ الصيام' : 'ابدأ الصيام الآن'}
      </Button>
    )
  }

  if (!confirming) {
    const early = status.remaining > 0
    return (
      <Button variant="outline" onClick={early ? () => setConfirming(true) : onEnd} className="w-full">
        إنهاء الصيام
      </Button>
    )
  }

  return (
    <div className="rounded-3xl border border-line bg-surface p-4">
      <p className="mb-3 text-center text-sm">لم تصل إلى هدفك بعد. هل تريد إنهاء الصيام الآن؟</p>
      <div className="flex gap-3">
        <Button onClick={onEnd} className="flex-1">
          نعم، أنهِه
        </Button>
        <Button variant="outline" onClick={() => setConfirming(false)} className="flex-1">
          تابع الصيام
        </Button>
      </div>
    </div>
  )
}
