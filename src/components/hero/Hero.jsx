import { useRef } from 'react'
import { motion } from 'framer-motion'
import { LogoMark } from '../ui/Logo'
import Mixed from '../ui/Mixed'
import Picture from '../media/Picture'
import { EASE } from '../../lib/motion'
import { useFinePointer, usePrefersReducedMotion } from '../../hooks/useMedia'
import { hero } from '../../content/site'
import { project, shots } from '../../content/media'
import './Hero.css'

const rise = (delay) => ({
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 1.1, ease: EASE, delay },
})

/*
 * The K mark at full height in the middle with the headline across it. On a
 * fine pointer a violet lens follows the cursor and shows the same scene
 * inverted underneath (a duplicate layer clipped to a circle).
 */
export default function Hero() {
  const ref = useRef(null)
  const fine = useFinePointer()
  const reduced = usePrefersReducedMotion()
  const lens = fine && !reduced
  const latest = project(hero.latest.project)
  const shot = shots[hero.latest.project]

  const move = (e) => {
    const r = ref.current.getBoundingClientRect()
    ref.current.style.setProperty('--mx', `${e.clientX - r.left}px`)
    ref.current.style.setProperty('--my', `${e.clientY - r.top}px`)
  }

  const scene = (
    <>
      <div className="hero__mark">
        <LogoMark />
      </div>
      <div className="hero__copy container">
        <p className="label hero__eyebrow">{hero.eyebrow}</p>
        <p className="hero__title" aria-hidden="true">
          <Mixed parts={hero.title} />
        </p>
      </div>
    </>
  )

  return (
    <section
      ref={ref}
      className={`hero contours${lens ? ' hero--lens' : ''}`}
      aria-labelledby="hero-title"
      onPointerMove={lens ? move : undefined}
    >
      <motion.div className="hero__layer" {...rise(0.15)}>
        {scene}
      </motion.div>
      {lens && (
        <div className="hero__layer hero__layer--lens" aria-hidden="true">
          {scene}
        </div>
      )}

      <h1 id="hero-title" className="visually-hidden">
        {hero.title.map((p) => (typeof p === 'string' ? p : p.serif)).join(' ')}
      </h1>

      <div className="hero__foot container">
        {latest && (
          <motion.a
            className="hero__latest"
            href={latest.url}
            target="_blank"
            rel="noopener noreferrer"
            {...rise(0.8)}
          >
            <span className="hero__latest-label">{hero.latest.label}</span>
            {shot && (
              <span className="hero__latest-img">
                <Picture image={shot} sizes="192px" alt="" />
              </span>
            )}
            <span className="hero__latest-name">{latest.title}</span>
            <span className="hero__latest-kind">
              {latest.kind} · {latest.domain}
              <span className="visually-hidden"> (opens in a new tab)</span>
            </span>
          </motion.a>
        )}
        <motion.p className="hero__lead" {...rise(0.95)}>
          {hero.lead}
        </motion.p>
      </div>
    </section>
  )
}
