import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useMotionValue, useSpring } from 'framer-motion'
import { useHoverMotion } from '../../hooks/useMedia'
import './CursorLabel.css'

const SPRING = { stiffness: 520, damping: 42, mass: 0.6 }
const read = (el) => el?.closest?.('[data-cursor]')?.getAttribute('data-cursor') ?? null

/**
 * A contextual cursor bubble for mouse users. It appears only over elements
 * that declare `data-cursor="Label"` (videos, galleries) and never replaces
 * the system cursor, so it adds a hint without hiding anything.
 */
export default function CursorLabel() {
  const enabled = useHoverMotion()
  const x = useMotionValue(-200)
  const y = useMotionValue(-200)
  const sx = useSpring(x, SPRING)
  const sy = useSpring(y, SPRING)
  const [label, setLabel] = useState(null)

  useEffect(() => {
    if (!enabled) return undefined
    let target = null
    let current = null
    const show = (next, e) => {
      // Appear at the pointer instead of springing in from the last spot.
      if (next && !current && e) {
        sx.jump(e.clientX)
        sy.jump(e.clientY)
        x.jump(e.clientX)
        y.jump(e.clientY)
      }
      current = next
      setLabel(next)
    }
    // Labels are resolved only when the pointer crosses an element boundary…
    const onOver = (e) => {
      target = e.target
      show(read(target), e)
    }
    // …and position is tracked only while a label is showing.
    const onMove = (e) => {
      if (!current) return
      x.set(e.clientX)
      y.set(e.clientY)
    }
    const onLeave = () => show(null)
    // A label can change under a still pointer (Play → Pause once a clip starts).
    const mo = new MutationObserver(() => show(read(target)))
    mo.observe(document.body, { subtree: true, attributes: true, attributeFilter: ['data-cursor'] })
    window.addEventListener('pointerover', onOver, { passive: true })
    window.addEventListener('pointermove', onMove, { passive: true })
    document.documentElement.addEventListener('pointerleave', onLeave)
    return () => {
      mo.disconnect()
      window.removeEventListener('pointerover', onOver)
      window.removeEventListener('pointermove', onMove)
      document.documentElement.removeEventListener('pointerleave', onLeave)
    }
  }, [enabled, x, y, sx, sy])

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
