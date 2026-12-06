import { useCallback, useSyncExternalStore } from 'react'

/** Reactive matchMedia that is safe during the first render. */
export function useMediaQuery(query, serverFallback = false) {
  const subscribe = useCallback(
    (callback) => {
      const mql = window.matchMedia(query)
      mql.addEventListener('change', callback)
      return () => mql.removeEventListener('change', callback)
    },
    [query],
  )
  return useSyncExternalStore(
    subscribe,
    () => window.matchMedia(query).matches,
    () => serverFallback,
  )
}

export const usePrefersReducedMotion = () => useMediaQuery('(prefers-reduced-motion: reduce)')
export const usePrefersDark = () => useMediaQuery('(prefers-color-scheme: dark)')
export const useIsMobile = () => useMediaQuery('(max-width: 767px)')
export const useFinePointer = () => useMediaQuery('(hover: hover) and (pointer: fine)')
/** Pointer-following effects: mouse users who have not asked for reduced motion. */
export const useHoverMotion = () => {
  const fine = useFinePointer()
  const reduced = usePrefersReducedMotion()
  return fine && !reduced
}

const subscribeVisibility = (callback) => {
  document.addEventListener('visibilitychange', callback)
  return () => document.removeEventListener('visibilitychange', callback)
}
/** True while the tab is visible (pause loops and video in background tabs). */
export const usePageVisible = () =>
  useSyncExternalStore(
    subscribeVisibility,
    () => !document.hidden,
    () => true,
  )
