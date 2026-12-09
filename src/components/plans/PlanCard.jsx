import { IconCheck } from '@tabler/icons-react'

export default function PlanCard({ title, note, fast, selected, onSelect }) {
  return (
    <button
      type="button"
      onClick={onSelect}
      aria-pressed={selected}
      className={`relative rounded-[1.25rem] bg-surface p-4 text-start transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-mark ${
        selected ? 'border-2 border-mark' : 'border border-line hover:border-muted'
      }`}
    >
      {selected && <IconCheck size={18} stroke={2.4} className="absolute top-3.5 left-3.5" />}
      <span className={`block leading-none ${fast ? 'font-num text-[2rem]' : 'font-display text-xl leading-normal'}`}>{title}</span>
      <span className="mt-1 mb-3 block text-sm text-muted">{note}</span>
      <span className="flex h-1.5 overflow-hidden rounded-full bg-track">
        <span className="bg-accent" style={{ width: `${((fast || 17) / 24) * 100}%` }} />
      </span>
    </button>
  )
}
