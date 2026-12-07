import { useEffect, useState } from 'react'
import Lenis from 'lenis'
import { gsap, ScrollTrigger } from '../../lib/gsap'
import { usePrefersReducedMotion } from '../../hooks/useMedia'
import { LenisContext } from './lenisContext'


/**
 * Lenis smooth scrolling, driven by GSAP's ticker so ScrollTrigger and Lenis
 * share one animation frame. Disabled entirely for reduced-motion users.
 */
export default function SmoothScroll({ children }) {
  const reduced = usePrefersReducedMotion()
  const [lenis, setLenis] = useState(null)

  useEffect(() => {
    if (reduced) return undefined

    const instance = new Lenis({
      // Each frame closes 8% of the gap to the target: a long, soft glide.
      lerp: 0.08,
      wheelMultiplier: 0.95,
      smoothWheel: true,
      touchMultiplier: 1.4,
      anchors: { offset: -80 },
    })
    instance.on('scroll', ScrollTrigger.update)

    const tick = (time) => instance.raf(time * 1000)
    gsap.ticker.add(tick)
    gsap.ticker.lagSmoothing(0)
    // Publishing an external instance created in this effect.
    // oxlint-disable-next-line react/set-state-in-effect
    setLenis(instance)

    return () => {
      gsap.ticker.remove(tick)
      instance.destroy()
      setLenis(null)
    }
  }, [reduced])

  return <LenisContext.Provider value={lenis}>{children}</LenisContext.Provider>
}
