import { Navigate, Outlet } from 'react-router-dom'
import Sidebar from './Sidebar'
import BottomNav from './BottomNav'
import { useFasting } from '../../store/FastingProvider'
import useReminders from '../../hooks/useReminders'

export default function AppLayout() {
  const { state } = useFasting()
  useReminders(state)
  if (!state.onboarded) return <Navigate to="/welcome" replace />

  return (
    <div className="flex min-h-dvh">
      <Sidebar />
      <main className="min-w-0 flex-1 px-5 pt-[max(1.5rem,env(safe-area-inset-top))] pb-32 lg:px-8 lg:py-7">
        <Outlet />
      </main>
      <BottomNav />
    </div>
  )
}
