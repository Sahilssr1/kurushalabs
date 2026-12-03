import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { motion, useMotionValue, useSpring } from 'framer-motion'
import { useFinePointer } from '../../hooks/useMedia'
import './Button.css'

const MotionLink = motion.create(Link)

/**
 * Primary call-to-action. Renders a router Link for internal paths, an
 * anchor for external/mailto URLs, or a button otherwise. Fine pointers get
 * a subtle magnetic pull.
 */
export default function Button({
  to,
  href,
  variant = 'primary',
  arrow = true,
  children,
  className = '',
  ...rest
}) {
  const ref = useRef(null)
  const fine = useFinePointer()
  const x = useSpring(useMotionValue(0), { stiffness: 220, damping: 18, mass: 0.4 })
  const y = useSpring(useMotionValue(0), { stiffness: 220, damping: 18, mass: 0.4 })

  const onMove = (e) => {
    if (!fine || !ref.current) return
    const r = ref.current.getBoundingClientRect()
    x.set((e.clientX - (r.left + r.width / 2)) * 0.22)
    y.set((e.clientY - (r.top + r.height / 2)) * 0.3)
  }
  const reset = () => {
    x.set(0)
    y.set(0)
  }

  const props = {
    ref,
    className: `btn btn--${variant} ${className}`,
    style: { x, y },
    onPointerMove: onMove,
    onPointerLeave: reset,
    ...rest,
  }

  const inner = (
    <>
      <span className="btn__label">{children}</span>
      {arrow && (
        <span className="btn__icon" aria-hidden="true">
          <svg viewBox="0 0 16 16" width="14" height="14">
            <path d="M3 13 13 3M5 3h8v8" fill="none" stroke="currentColor" strokeWidth="1.6" />
          </svg>
        </span>
      )}
    </>
  )

  if (to) return <MotionLink to={to} {...props}>{inner}</MotionLink>
  if (href) return <motion.a href={href} {...props}>{inner}</motion.a>
  return <motion.button type="button" {...props}>{inner}</motion.button>
}
