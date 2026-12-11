import { createBrowserRouter, Navigate } from 'react-router-dom'
import AppLayout from './components/layout/AppLayout'
import Timer from './pages/Timer'
import History from './pages/History'
import Stats from './pages/Stats'
import Settings from './pages/Settings'
import Welcome from './pages/Welcome'
import Plans from './pages/Plans'
import About from './pages/About'

export const router = createBrowserRouter(
  [
    { path: 'welcome', element: <Welcome /> },
    { path: 'plans', element: <Plans /> },
    {
      element: <AppLayout />,
      children: [
        { index: true, element: <Timer /> },
        { path: 'history', element: <History /> },
        { path: 'stats', element: <Stats /> },
        { path: 'settings', element: <Settings /> },
        { path: 'settings/about', element: <About /> },
        { path: '*', element: <Navigate to="/" replace /> },
      ],
    },
  ],
  { basename: import.meta.env.BASE_URL },
)
