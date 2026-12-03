import { Fragment } from 'react'
import { motion } from 'framer-motion'
import { EASE } from '../../lib/motion'

/**
 * Splits text into words (and optionally characters) that rise into view.
 * The accessible name stays intact via aria-label on the wrapper.
 */
export function SplitText({
  text,
  as: Tag = 'span',
  by = 'word',
  delay = 0,
  stagger = 0.06,
  className = '',
  animateOnMount = false,
}) {
  const MotionTag = motion[Tag] ?? motion.span
  const words = text.split(' ')
  const trigger = animateOnMount
    ? { initial: 'hidden', animate: 'show' }
    : { initial: 'hidden', whileInView: 'show', viewport: { once: true, margin: '0px 0px -12% 0px' } }

  return (
    <MotionTag
      className={`split ${className}`}
      aria-label={text}
      {...trigger}
      transition={{ staggerChildren: stagger, delayChildren: delay }}
    >
      {words.map((word, wi) => (
        <Fragment key={`${word}-${wi}`}>
          <span className="split__word" aria-hidden="true">
            {(by === 'char' ? [...word] : [word]).map((part, pi) => (
              <span className="split__mask" key={pi}>
                <motion.span className="split__inner" variants={variants}>
                  {part}
                </motion.span>
              </span>
            ))}
          </span>
          {wi < words.length - 1 ? ' ' : null}
        </Fragment>
      ))}
    </MotionTag>
  )
}

const variants = {
  hidden: { y: '110%', rotate: 4 },
  show: { y: '0%', rotate: 0, transition: { duration: 1, ease: EASE } },
}

/** Generic fade-and-rise wrapper for blocks entering the viewport. */
export function Reveal({ children, as = 'div', delay = 0, y = 36, className = '', ...rest }) {
  const MotionTag = motion[as] ?? motion.div
  return (
    <MotionTag
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -10% 0px' }}
      transition={{ duration: 1, ease: EASE, delay }}
      {...rest}
    >
      {children}
    </MotionTag>
  )
}

