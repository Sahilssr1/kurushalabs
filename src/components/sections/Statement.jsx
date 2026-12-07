import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { statement } from '../../content/site'
import './Statement.css'

function Word({ part, range, progress }) {
  const opacity = useTransform(progress, range, [0.18, 1])
  const script = typeof part !== 'string'
  return (
    <motion.span className={script ? "script" : undefined} style={{ opacity }}>
      {script ? part.script : part}
    </motion.span>
  )
}

/* One big centred statement on the ink ground; words light up as you scroll. */
export default function Statement({ parts = statement, label = 'About Kurusa Labs' }) {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 75%', 'end 55%'] })
  // Split the string parts into single words so the reveal moves word by word.
  const words = parts.flatMap((p) => (typeof p === 'string' ? p.split(' ') : [p]))
  const text = parts.map((p) => (typeof p === 'string' ? p : p.script)).join(' ')

  return (
    <section className="section section--ink statement grain" aria-label={label}>
      <div className="container">
        <p ref={ref} className="display statement__text">
          <span className="visually-hidden">{text}</span>
          <span aria-hidden="true">
            {words.map((part, i) => (
              <span key={i}>
                {i > 0 && ' '}
                <Word part={part} progress={scrollYProgress} range={[i / words.length, (i + 1) / words.length]} />
              </span>
            ))}
          </span>
        </p>
      </div>
    </section>
  )
}
