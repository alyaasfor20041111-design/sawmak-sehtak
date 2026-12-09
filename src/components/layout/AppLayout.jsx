import { Outlet } from 'react-router-dom'
import Sidebar from './Sidebar'
import BottomNav from './BottomNav'

export default function AppLayout() {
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
