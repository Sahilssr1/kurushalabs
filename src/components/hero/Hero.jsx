import { Fragment } from 'react'
import { motion } from 'framer-motion'
import { LogoMark } from '../ui/Logo'
import { EASE } from '../../lib/motion'
import { hero } from '../../content/site'
import './Hero.css'

/* Small marks set inline in the headline. */
function InlineIcon({ icon }) {
  if (icon === 'mark') {
    return (
      <span className="hero__pill" aria-hidden="true">
        <LogoMark mono />
      </span>
    )
  }
  return (
    <svg className="hero__spark" viewBox="0 0 32 32" aria-hidden="true" focusable="false">
      <path d="M16 0c1.2 8.6 7.4 14.8 16 16-8.6 1.2-14.8 7.4-16 16-1.2-8.6-7.4-14.8-16-16C8.6 14.8 14.8 8.6 16 0z" fill="currentColor" />
    </svg>
  )
}

// One entry per word or mark, so the headline can wrap between any two.
const WORDS = hero.headline.flatMap((part) => (typeof part === 'string' ? part.split(' ') : [part]))

/*
 * Typographic hero: the K mark at full size top-left, the headline set large
 * at the bottom right with small marks inline, and a one-line description and
 * scroll cue along the bottom edge.
 */
export default function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <motion.div
        className="hero__mark"
        initial={{ opacity: 0, scale: 0.86, rotate: -8 }}
        animate={{ opacity: 1, scale: 1, rotate: 0 }}
        transition={{ duration: 1.3, ease: EASE, delay: 0.1 }}
        aria-hidden="true"
      >
        <LogoMark />
      </motion.div>

      <div className="hero__base">
        <motion.p
          className="hero__lead"
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: EASE, delay: 0.9 }}
        >
          {hero.lead}
        </motion.p>

        <h1 id="hero-title" className="hero__title">
          {WORDS.map((part, i) => (
            <Fragment key={i}>
              <span className="hero__clip">
                <motion.span
                  className="hero__word"
                  initial={{ y: '105%' }}
                  animate={{ y: '0%' }}
                  transition={{ duration: 1, ease: EASE, delay: 0.35 + i * 0.05 }}
                >
                  {typeof part === 'string' ? part : <InlineIcon icon={part.icon} />}
                </motion.span>
              </span>{' '}
            </Fragment>
          ))}
        </h1>

        <motion.a
          href="#work"
          className="hero__scroll"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.2 }}
        >
          Scroll down
          <svg viewBox="0 0 16 16" width="12" height="12" aria-hidden="true">
            <path d="M3 3l10 10M13 5v8H5" fill="none" stroke="currentColor" strokeWidth="1.5" />
          </svg>
        </motion.a>
      </div>
    </section>
  )
}
