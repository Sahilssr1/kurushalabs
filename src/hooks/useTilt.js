import { useMotionValue, useSpring, useTransform } from 'framer-motion'
import { useFinePointer, usePrefersReducedMotion } from './useMedia'

/**
 * Pointer-driven 3D tilt for cards. Also exposes the pointer position as
 * CSS custom properties (--px/--py) for spotlight effects.
 */
export function useTilt(max = 6) {
  const fine = useFinePointer()
  const reduced = usePrefersReducedMotion()
  const enabled = fine && !reduced
  const rx = useSpring(useMotionValue(0), { stiffness: 150, damping: 18 })
  const ry = useSpring(useMotionValue(0), { stiffness: 150, damping: 18 })
  const rotateX = useTransform(rx, (v) => `${v}deg`)
  const rotateY = useTransform(ry, (v) => `${v}deg`)

  const onPointerMove = (e) => {
    const el = e.currentTarget
    const r = el.getBoundingClientRect()
    const px = (e.clientX - r.left) / r.width
    const py = (e.clientY - r.top) / r.height
    el.style.setProperty('--px', `${px * 100}%`)
    el.style.setProperty('--py', `${py * 100}%`)
    if (!enabled) return
    ry.set((px - 0.5) * max * 2)
    rx.set(-(py - 0.5) * max * 2)
  }
  const onPointerLeave = () => {
    rx.set(0)
    ry.set(0)
  }

  return {
    style: enabled ? { rotateX, rotateY, transformPerspective: 1100 } : undefined,
    handlers: { onPointerMove, onPointerLeave },
  }
}
