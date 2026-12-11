import { Navigate, Outlet, useLocation } from 'react-router-dom'
import Sidebar from './Sidebar'
import BottomNav from './BottomNav'
import { useFasting } from '../../store/FastingProvider'
import useReminders from '../../hooks/useReminders'

export default function AppLayout() {
  const { state } = useFasting()
  const { pathname } = useLocation()
  useReminders(state)
  if (!state.onboarded) return <Navigate to="/welcome" replace />

  return (
    <div className="flex min-h-dvh">
      <a href="#content" className="sr-only rounded-xl bg-ink px-4 py-2 text-bg focus:not-sr-only focus:fixed focus:start-3 focus:top-3 focus:z-50">
        انتقل إلى المحتوى
      </a>
      <Sidebar />
      <main id="content" tabIndex={-1} className="min-w-0 flex-1 outline-none px-5 pt-[max(1.5rem,env(safe-area-inset-top))] pb-32 lg:px-8 lg:py-7">
        <div key={pathname} className="animate-page">
          <Outlet />
        </div>
      </main>
      <BottomNav />
    </div>
  )
}
