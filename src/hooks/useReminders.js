import { useEffect } from 'react'
import { upcomingEvents } from '../utils/notifications'

const MAX_DELAY = 2 ** 31 - 1

async function show({ id, title, body }) {
  const options = { body, tag: id, lang: 'ar', dir: 'rtl', icon: `${import.meta.env.BASE_URL}icon-192.png`, badge: `${import.meta.env.BASE_URL}icon-192.png` }
  try {
    const registration = await navigator.serviceWorker.ready
    await registration.showNotification(title, options)
  } catch {
    new Notification(title, options)
  }
}

export default function useReminders(state) {
  useEffect(() => {
    if (!('Notification' in window) || Notification.permission !== 'granted') return
    const timers = upcomingEvents(state, Date.now())
      .filter((event) => event.at - Date.now() < MAX_DELAY)
      .map((event) => setTimeout(() => show(event), event.at - Date.now()))
    return () => timers.forEach(clearTimeout)
  }, [state])
}
