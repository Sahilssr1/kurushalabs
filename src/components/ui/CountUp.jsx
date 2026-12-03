import { useEffect, useLayoutEffect, useRef } from 'react'
import { animate, useInView } from 'framer-motion'
import { usePrefersReducedMotion } from '../../hooks/useMedia'
import { EASE } from '../../lib/motion'

const pad = (n) => String(Math.round(n)).padStart(2, '0')

/** Counts up to a real value when it scrolls into view. Renders the final value without JS. */
export default function CountUp({ value, className = '' }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '0px 0px -10% 0px' })
  const reduced = usePrefersReducedMotion()

  // Start from zero (before paint) so the count is visible when it runs.
  useLayoutEffect(() => {
    if (!reduced && ref.current) ref.current.textContent = pad(0)
  }, [reduced])

  useEffect(() => {
    const el = ref.current
    if (!el || reduced || !inView) return undefined
    const controls = animate(0, value, {
      duration: 1.4,
      ease: EASE,
      onUpdate: (v) => {
        el.textContent = pad(v)
      },
    })
    return () => controls.stop()
  }, [inView, reduced, value])

  return (
    <span ref={ref} className={className}>
      {pad(value)}
    </span>
  )
}
