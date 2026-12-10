import { useRef } from 'react'
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import { useHoverMotion } from '../../hooks/useMedia'

const SPRING = { stiffness: 160, damping: 18, mass: 0.5 }

/**
 * Tilts its content a few degrees toward the pointer, for a subtle sense of
 * depth on cards. Mouse users only; touch and reduced-motion users get a
 * still card. Extra props go to the wrapper.
 */
export default function Tilt({ as = 'div', max = 4, className = '', children, ...rest }) {
  const MotionTag = motion[as] ?? motion.div
  const ref = useRef(null)
  const on = useHoverMotion()
  const px = useMotionValue(0)
  const py = useMotionValue(0)
  const rotateY = useSpring(useTransform(px, [-0.5, 0.5], [-max, max]), SPRING)
  const rotateX = useSpring(useTransform(py, [-0.5, 0.5], [max, -max]), SPRING)

  const onMove = (e) => {
    if (!on || !ref.current) return
    const r = ref.current.getBoundingClientRect()
    px.set((e.clientX - r.left) / r.width - 0.5)
    py.set((e.clientY - r.top) / r.height - 0.5)
  }
  const onLeave = () => {
    px.set(0)
    py.set(0)
  }

  return (
    <MotionTag
      ref={ref}
      className={className}
      style={on ? { rotateX, rotateY, transformPerspective: 900 } : undefined}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      {...rest}
    >
      {children}
    </MotionTag>
  )
}
