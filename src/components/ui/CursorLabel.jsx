import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useMotionValue, useSpring } from 'framer-motion'
import { useFinePointer, usePrefersReducedMotion } from '../../hooks/useMedia'
import './CursorLabel.css'

/**
 * A contextual cursor bubble for mouse users. It appears only over elements
 * that declare `data-cursor="Label"` (videos, galleries) and never replaces
 * the system cursor, so it adds a hint without hiding anything.
 */
export default function CursorLabel() {
  const fine = useFinePointer()
  const reduced = usePrefersReducedMotion()
  const enabled = fine && !reduced
  const x = useMotionValue(-200)
  const y = useMotionValue(-200)
  const sx = useSpring(x, { stiffness: 520, damping: 42, mass: 0.6 })
  const sy = useSpring(y, { stiffness: 520, damping: 42, mass: 0.6 })
  const [label, setLabel] = useState(null)

  useEffect(() => {
    if (!enabled) return undefined
    const read = (target) => target?.closest?.('[data-cursor]')?.getAttribute('data-cursor') ?? null
    let last = null
    const onMove = (e) => {
      x.set(e.clientX)
      y.set(e.clientY)
      last = e.target
      setLabel(read(e.target))
    }
    // The label under a still pointer can change (e.g. Play → Pause after a click).
    const onClick = () => requestAnimationFrame(() => setLabel(read(last)))
    const onLeave = () => setLabel(null)
    window.addEventListener('pointermove', onMove, { passive: true })
    window.addEventListener('click', onClick, true)
    document.documentElement.addEventListener('pointerleave', onLeave)
    return () => {
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('click', onClick, true)
      document.documentElement.removeEventListener('pointerleave', onLeave)
    }
  }, [enabled, x, y])

  if (!enabled) return null
  return (
    <motion.div className="cursor-label" style={{ x: sx, y: sy }} aria-hidden="true">
      <AnimatePresence>
        {label && (
          <motion.span
            key="bubble"
            className="cursor-label__bubble"
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 420, damping: 30 }}
          >
            {label}
          </motion.span>
        )}
      </AnimatePresence>
    </motion.div>
  )
}
