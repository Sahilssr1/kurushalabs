import { useEffect, useLayoutEffect, useRef } from 'react'
import { animate, useInView } from 'framer-motion'
import { usePrefersReducedMotion } from '../../hooks/useMedia'

const pad = (n, digits) => String(Math.round(n)).padStart(digits, '0')

/** Counts up to a real value when it scrolls into view. Renders the final value without JS. */
export default function CountUp({ value, digits = 2, duration = 1.4, className = '' }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '0px 0px -10% 0px' })
  const reduced = usePrefersReducedMotion()

  // Start from zero (before paint) so the count is visible when it runs.
  useLayoutEffect(() => {
    if (!reduced && ref.current) ref.current.textContent = pad(0, digits)
  }, [reduced, digits])

  useEffect(() => {
    const el = ref.current
    if (!el || reduced || !inView) return undefined
    const controls = animate(0, value, {
      duration,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => {
        el.textContent = pad(v, digits)
      },
    })
    return () => controls.stop()
  }, [inView, reduced, value, digits, duration])

  return (
    <span ref={ref} className={className}>
      {pad(value, digits)}
    </span>
  )
}
