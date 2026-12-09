import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { RouterProvider } from 'react-router-dom'
import './index.css'
import { router } from './router'
import { FastingProvider } from './store/FastingProvider'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <FastingProvider>
      <RouterProvider router={router} />
    </FastingProvider>
  </StrictMode>,
)
