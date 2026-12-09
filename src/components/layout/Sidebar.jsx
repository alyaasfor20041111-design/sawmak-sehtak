import { NavLink } from 'react-router-dom'
import Logo from '../Logo'
import { navItems } from '../../data/nav'

export default function Sidebar() {
  return (
    <aside className="sticky top-0 hidden h-dvh w-64 shrink-0 flex-col gap-7 border-l border-line bg-surface px-4 py-7 lg:flex">
      <div className="flex items-center gap-2.5 px-2">
        <Logo size={42} className="text-mark" />
        <span className="font-display text-xl">صومك صحتك</span>
      </div>
      <nav aria-label="القائمة الرئيسية" className="flex flex-col gap-1">
        {navItems.map(({ to, label, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            end
            className={({ isActive }) =>
              `flex items-center gap-3 rounded-2xl px-3.5 py-3 transition-colors ${
                isActive ? 'bg-chip font-medium text-chip-ink' : 'text-muted hover:bg-surface-2 hover:text-ink'
              }`
            }
          >
            <Icon size={22} stroke={1.8} />
            {label}
          </NavLink>
        ))}
      </nav>
    </aside>
  )
}
