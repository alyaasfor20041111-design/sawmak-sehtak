import { useEffect, useState } from 'react'

export const notificationsSupported = () => 'Notification' in window && 'serviceWorker' in navigator

const current = () => (notificationsSupported() ? Notification.permission : 'unsupported')

export default function useNotificationPermission() {
  const [permission, setPermission] = useState(current)

  useEffect(() => {
    const refresh = () => setPermission(current())
    document.addEventListener('visibilitychange', refresh)
    return () => document.removeEventListener('visibilitychange', refresh)
  }, [])

  const request = async () => {
    if (!notificationsSupported()) return 'unsupported'
    const result = await Notification.requestPermission()
    setPermission(result)
    return result
  }

  return [permission, request]
}
