import { NavLink } from 'react-router-dom'
import { navItems } from '../../data/nav'

export default function BottomNav() {
  return (
    <nav
      aria-label="القائمة الرئيسية"
      className="fixed inset-x-0 bottom-0 z-10 flex justify-around border-t border-line bg-surface px-4 pt-2.5 pb-[max(0.75rem,env(safe-area-inset-bottom))] lg:hidden"
    >
      {navItems.map(({ to, label, icon: Icon }) => (
        <NavLink
          key={to}
          to={to}
          end={to === '/'}
          className={({ isActive }) =>
            `flex min-w-16 flex-col items-center gap-1 text-xs transition-colors ${isActive ? 'font-medium text-ink' : 'text-muted'}`
          }
        >
          {({ isActive }) => (
            <>
              <Icon size={24} stroke={isActive ? 2 : 1.7} />
              {label}
              <span className={`size-1.5 rounded-full ${isActive ? 'bg-accent' : ''}`} />
            </>
          )}
        </NavLink>
      ))}
    </nav>
  )
}
