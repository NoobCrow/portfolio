import { useSyncExternalStore } from 'react'

const isDark = () => document.documentElement.classList.contains('dark')

export function setTheme(dark) {
  document.documentElement.classList.toggle('dark', dark)
  try {
    localStorage.setItem('theme', dark ? 'dark' : 'light')
  } catch {
    /* ignore */
  }
  window.dispatchEvent(new Event('themechange'))
}

export const toggleTheme = () => setTheme(!isDark())

const subscribe = (cb) => {
  window.addEventListener('themechange', cb)
  return () => window.removeEventListener('themechange', cb)
}

export const useTheme = () => useSyncExternalStore(subscribe, isDark, () => true)
