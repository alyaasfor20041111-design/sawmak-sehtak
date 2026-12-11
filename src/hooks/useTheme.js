import { useSyncExternalStore } from 'react'

const KEY = 'theme'
const COLORS = { light: '#F7EFEC', dark: '#1A060C' }
const media = matchMedia('(prefers-color-scheme: dark)')
const listeners = new Set()

function read() {
  try {
    return localStorage.getItem(KEY) ?? 'system'
  } catch {
    return 'system'
  }
}

function apply() {
  const theme = read()
  const dark = theme === 'dark' || (theme === 'system' && media.matches)
  document.documentElement.classList.toggle('dark', dark)
  document.querySelectorAll('meta[name="theme-color"]').forEach((m) => m.setAttribute('content', COLORS[dark ? 'dark' : 'light']))
}

function setTheme(theme) {
  try {
    localStorage.setItem(KEY, theme)
  } catch {
    // storage blocked: the choice lasts until the page closes
  }
  apply()
  listeners.forEach((listener) => listener())
}

media.addEventListener('change', apply)

const subscribe = (listener) => {
  listeners.add(listener)
  return () => listeners.delete(listener)
}

export default function useTheme() {
  return [useSyncExternalStore(subscribe, read), setTheme]
}
