import { IconSparkles } from '@tabler/icons-react'

export default function Motivation({ text }) {
  return (
    <p key={text} className="animate-page flex items-center gap-2 text-sm text-muted">
      <IconSparkles size={18} stroke={1.8} className="shrink-0 text-mark" aria-hidden="true" />
      {text}
    </p>
  )
}
