import { useEffect, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useLenis } from './lenisContext'
import { ScrollTrigger } from '../../lib/gsap'
import { EASE } from '../../lib/motion'

/**
 * Wraps each route. A curtain wipes away on enter and covers on exit, and
 * scroll position is reset (or moved to the #hash target) once the incoming
 * page has mounted — so the jump is hidden behind the transition.
 */
// The very first page load plays its own entrance; no curtain needed.
let isFirstLoad = true

export default function PageTransition({ children }) {
  const { pathname, hash } = useLocation()
  const [ownPath] = useState(pathname)
  const [first] = useState(() => isFirstLoad)
  const lenis = useLenis()

  useEffect(() => {
    isFirstLoad = false
  }, [])

  useEffect(() => {
    if (pathname !== ownPath) return undefined // this page is exiting
    const scrollTo = (target, immediate) => {
      // Element offsets come from CSS scroll-margin-top, which Lenis also honours.
      if (lenis) lenis.scrollTo(target, { immediate, force: true })
      else if (typeof target === 'number') window.scrollTo(0, target)
      else target.scrollIntoView({ block: 'start', behavior: immediate ? 'auto' : 'smooth' })
    }
    if (!hash) {
      scrollTo(0, true)
      return undefined
    }
    // A malformed escape in the hash (e.g. "#%") must not throw.
    let targetId = hash.slice(1)
    try {
      targetId = decodeURIComponent(targetId)
    } catch {
      /* keep the raw id */
    }
    // The route chunk may still be loading: retry until the target exists.
    let tries = 0
    let id = 0
    const attempt = () => {
      const el = document.getElementById(targetId)
      if (el) {
        // Lenis caches the scroll limit; re-measure now that the route rendered.
        lenis?.resize()
        ScrollTrigger.refresh()
        scrollTo(el, false)
      } else if (tries++ < 30) {
        id = window.setTimeout(attempt, 100)
      }
    }
    id = window.setTimeout(attempt, 120)
    return () => window.clearTimeout(id)
  }, [pathname, hash, ownPath, lenis])

  return (
    <>
      <motion.div
        className="page"
        initial={first ? false : { opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0, transition: { duration: 0.8, ease: EASE, delay: 0.25 } }}
        exit={{ opacity: 0, y: -16, transition: { duration: 0.35, ease: EASE } }}
        onAnimationComplete={() => ScrollTrigger.refresh()}
      >
        {children}
      </motion.div>
      <motion.div
        className="curtain"
        aria-hidden="true"
        initial={first ? { scaleY: 0 } : { scaleY: 1, transformOrigin: '50% 0%' }}
        animate={{ scaleY: 0, transition: { duration: 0.75, ease: EASE, delay: 0.05 } }}
        exit={{ scaleY: 1, transformOrigin: '50% 100%', transition: { duration: 0.45, ease: EASE } }}
      />
    </>
  )
}
