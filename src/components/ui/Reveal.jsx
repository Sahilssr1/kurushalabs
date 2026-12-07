import { Fragment } from 'react'
import { motion } from 'framer-motion'
import { EASE } from '../../lib/motion'

/**
 * Text that pops up letter by letter as it scrolls into view: each letter
 * springs up from a small, tilted dot and overshoots into place. Words never
 * break across lines. Script text (`className` containing `script`) is
 * written on left to right instead, like a pen stroke. Screen readers get
 * the plain text once.
 */
export function SplitText({
  text,
  as: Tag = 'span',
  delay = 0,
  stagger = 0.028,
  className = '',
  animateOnMount = false,
  ...rest
}) {
  const MotionTag = motion[Tag] ?? motion.span
  const trigger = animateOnMount
    ? { initial: 'hidden', animate: 'show' }
    : { initial: 'hidden', whileInView: 'show', viewport: { once: true, margin: '0px 0px -10% 0px' } }

  if (/\bscript\b/.test(className)) {
    return (
      <MotionTag className={`split split--write ${className}`} variants={write} custom={delay} {...trigger} {...rest}>
        {text}
      </MotionTag>
    )
  }

  let n = 0
  return (
    <MotionTag className={`split ${className}`} {...trigger} transition={{ staggerChildren: stagger, delayChildren: delay }} {...rest}>
      <span className="visually-hidden">{text}</span>
      {text.split(' ').map((word, wi, all) => (
        <Fragment key={`${word}-${wi}`}>
          <span className="split__word" aria-hidden="true">
            {[...word].map((ch, ci) => (
              <motion.span className="split__char" key={ci} variants={pop} custom={n++}>
                {ch}
              </motion.span>
            ))}
          </span>
          {wi < all.length - 1 ? ' ' : null}
        </Fragment>
      ))}
    </MotionTag>
  )
}

/** A giant word on its own: pops in as soon as it scrolls into view. */
export function PopText({ text, className = '', ...rest }) {
  return <SplitText text={text} className={className} stagger={0.045} {...rest} />
}

const pop = {
  hidden: (i) => ({ opacity: 0, y: '0.55em', scale: 0.35, rotate: i % 2 ? 12 : -12 }),
  show: {
    opacity: 1,
    y: '0em',
    scale: 1,
    rotate: 0,
    transition: { type: 'spring', stiffness: 520, damping: 15, mass: 0.7, opacity: { duration: 0.2 } },
  },
}

// The clip extends past the box so swashes and descenders are not cut off.
const write = {
  hidden: { clipPath: 'inset(-60% 100% -60% -15%)' },
  show: (delay) => ({
    clipPath: 'inset(-60% -15% -60% -15%)',
    transition: { duration: 1.3, ease: EASE, delay: delay + 0.25 },
  }),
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

