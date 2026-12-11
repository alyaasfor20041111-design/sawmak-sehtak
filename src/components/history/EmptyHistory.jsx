import { Link } from 'react-router-dom'
import Logo from '../Logo'

export default function EmptyHistory() {
  return (
    <div className="flex flex-col items-center gap-3 rounded-[2rem] border border-line bg-surface px-6 py-14 text-center">
      <Logo size={120} className="text-mark opacity-35" />
      <h2 className="font-display text-xl leading-relaxed">لا توجد صيامات بعد</h2>
      <p className="max-w-xs leading-relaxed text-muted">ابدأ أول صيام من شاشة المؤقت وسيظهر هنا.</p>
      <Link to="/" className="mt-2 rounded-2xl bg-accent px-6 py-3.5 font-medium text-accent-ink transition hover:brightness-110">
        اذهب إلى المؤقت
      </Link>
    </div>
  )
}
