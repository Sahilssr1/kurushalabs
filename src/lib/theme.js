import { useSyncExternalStore } from 'react'

/*
 * Colour theme: 'light' or 'dark' on <html data-theme>. It follows the system
 * setting until the visitor picks one with the toggle; that choice is stored.
 * public/theme-init.js applies the same rule before first paint.
 */
const KEY = 'kl-theme'
const COLORS = { light: '#fffae5', dark: '#000000' }
const listeners = new Set()
const systemQuery = () => window.matchMedia('(prefers-color-scheme: dark)')

function stored() {
  try {
    const v = localStorage.getItem(KEY)
    return v === 'light' || v === 'dark' ? v : null
  } catch {
    return null
  }
}

function apply(theme) {
  const root = document.documentElement
  if (root.dataset.theme === theme) return
  // Let colours cross-fade for a moment instead of snapping
  root.classList.add('theme-switching')
  root.dataset.theme = theme
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', COLORS[theme])
  window.setTimeout(() => root.classList.remove('theme-switching'), 400)
  listeners.forEach((fn) => fn())
}

export const getTheme = () => document.documentElement.dataset.theme || (systemQuery().matches ? 'dark' : 'light')

export function setTheme(theme) {
  try {
    localStorage.setItem(KEY, theme)
  } catch {
    // Storage blocked: the choice still applies for this page view
  }
  apply(theme)
}

function subscribe(fn) {
  listeners.add(fn)
  const mql = systemQuery()
  // Follow live system changes only while the visitor hasn't chosen
  const onSystem = () => {
    if (!stored()) apply(mql.matches ? 'dark' : 'light')
  }
  mql.addEventListener('change', onSystem)
  return () => {
    listeners.delete(fn)
    mql.removeEventListener('change', onSystem)
  }
}

export const useTheme = () => useSyncExternalStore(subscribe, getTheme, () => 'light')
