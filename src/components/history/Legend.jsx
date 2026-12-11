const ITEMS = [
  ['bg-accent', 'مكتمل'],
  ['border-2 border-dashed border-eat', 'لم يكتمل'],
  ['border-2 border-mark', 'اليوم'],
]

export default function Legend() {
  return (
    <ul className="mt-4 flex flex-wrap gap-4 text-xs text-muted">
      {ITEMS.map(([style, label]) => (
        <li key={label} className="flex items-center gap-1.5">
          <span className={`size-3 rounded-full ${style}`} />
          {label}
        </li>
      ))}
    </ul>
  )
}
