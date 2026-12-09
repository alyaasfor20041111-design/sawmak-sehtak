const variants = {
  primary: 'bg-accent text-accent-ink hover:brightness-110',
  outline: 'border border-line text-ink hover:bg-surface-2',
}

export default function Button({ variant = 'primary', className = '', ...props }) {
  return (
    <button
      type="button"
      className={`rounded-2xl px-5 py-4 text-base font-medium transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-mark active:scale-[0.98] ${variants[variant]} ${className}`}
      {...props}
    />
  )
}
