export default function TimeCell({ label, value, note }) {
  return (
    <div className="rounded-3xl border border-line bg-surface p-4">
      <p className="text-sm text-muted">{label}</p>
      <p className="font-num text-3xl leading-tight">{value}</p>
      <p className="text-xs text-muted">{note}</p>
    </div>
  )
}
