export default function PageHeader({ title, subtitle, action }) {
  return (
    <header className="mb-6 flex min-h-16 items-center justify-between gap-4">
      <div>
        <h1 className="font-display text-2xl leading-relaxed lg:text-3xl">{title}</h1>
        {subtitle && <p className="text-sm text-muted">{subtitle}</p>}
      </div>
      {action}
    </header>
  )
}
