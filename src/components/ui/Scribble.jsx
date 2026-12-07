import { motion } from 'framer-motion'
import { EASE } from '../../lib/motion'
import './Scribble.css'

/*
 * Hand-drawn marks in the brand orange, drawn in when they scroll into view:
 * `circle` loops twice around the word it wraps, `swoosh` is a long wave
 * through or under a heading. Decorative only.
 */
const PATHS = {
  circle: {
    viewBox: '0 0 400 160',
    d: [
      'M210 18C120 10 30 34 22 82c-8 50 96 70 196 66 96-4 170-30 168-74C384 30 300 8 200 14 140 18 92 30 70 44',
      'M236 26C140 18 50 44 42 86c-6 40 90 58 182 54 90-4 150-26 150-62',
    ],
  },
  swoosh: {
    viewBox: '0 0 600 80',
    d: [
      'M4 62C70 58 120 20 170 22c44 2 30 40 70 40 46 0 80-46 130-48 52-2 70 34 120 32 40-2 70-24 104-40',
      'M30 74c120-8 260-22 420-40 60-6 110-12 146-18',
    ],
  },
}

export default function Scribble({ variant = 'circle', className = '', delay = 0.2 }) {
  const { viewBox, d } = PATHS[variant]
  return (
    <svg className={`scribble scribble--${variant} ${className}`} viewBox={viewBox} aria-hidden="true" focusable="false">
      {d.map((path, i) => (
        <motion.path
          key={i}
          d={path}
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true, margin: '0px 0px -10% 0px' }}
          transition={{ duration: 1.1, ease: EASE, delay: delay + i * 0.35 }}
        />
      ))}
    </svg>
  )
}
