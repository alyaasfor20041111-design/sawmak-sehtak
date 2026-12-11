export function SettingsGroup({ title, children }) {
  return (
    <section className="flex flex-col gap-2">
      <h2 className="px-1 text-sm text-muted">{title}</h2>
      <div className="rounded-3xl border border-line bg-surface px-4">{children}</div>
    </section>
  )
}

export function SettingsRow({ icon: Icon, label, value, as: Tag = 'div', className = '', ...props }) {
  return (
    <Tag className={`flex w-full items-center gap-3 border-b border-line py-4 text-start last:border-0 ${className}`} {...props}>
      <Icon size={20} stroke={1.8} className="shrink-0 text-muted" aria-hidden="true" />
      <span className="flex-1">{label}</span>
      {value}
    </Tag>
  )
}
