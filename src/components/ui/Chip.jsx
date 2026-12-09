export default function Chip({ children, className = '' }) {
  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full bg-chip px-3 py-1.5 text-sm font-medium text-chip-ink ${className}`}>
      {children}
    </span>
  )
}
