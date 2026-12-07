import { Fragment, useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { usePrefersReducedMotion } from '../../hooks/useMedia'
import { EASE } from '../../lib/motion'

/**
 * Text revealed by the scroll itself: as the line travels up the viewport
 * each word (each letter, for a single word) rises and fades in, tied to the
 * scroll position, so it moves with Lenis' smooth glide and reverses when
 * scrolling back. Script text (`className` containing `script`) is written
 * on left to right the same way. Headlines already on screen at load
 * (`animateOnMount`) ease in once instead. Screen readers get the plain text;
 * reduced-motion users get static text.
 */
export function SplitText({ text, as: Tag = 'span', delay = 0, className = '', animateOnMount = false, ...rest }) {
  const MotionTag = motion[Tag] ?? motion.span
  const ref = useRef(null)
  const reduced = usePrefersReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 96%', 'start 70%'] })
  const clip = useTransform(scrollYProgress, [0, 1], ['inset(-60% 100% -60% -15%)', 'inset(-60% -15% -60% -15%)'])
  const script = /\bscript\b/.test(className)

  if (reduced) {
    return (
      <MotionTag ref={ref} className={`split ${className}`} {...rest}>
        {text}
      </MotionTag>
    )
  }

  if (script) {
    const motionProps = animateOnMount
      ? { initial: { clipPath: write.from }, animate: { clipPath: write.to }, transition: { duration: 1.3, ease: EASE, delay: delay + 0.25 } }
      : { style: { clipPath: clip } }
    return (
      <MotionTag ref={ref} className={`split split--write ${className}`} {...motionProps} {...rest}>
        {text}
      </MotionTag>
    )
  }

  const words = text.split(' ')
  // A single word reveals letter by letter, a line word by word.
  const units = words.length === 1 ? [...text] : words
  const span = units.length

  return (
    <MotionTag ref={ref} className={`split ${className}`} {...rest}>
      <span className="visually-hidden">{text}</span>
      <span aria-hidden="true">
        {units.map((u, i) => (
          <Fragment key={i}>
            <Unit text={u} index={i} count={span} progress={scrollYProgress} onMount={animateOnMount} delay={delay} />
            {span === words.length && i < span - 1 ? ' ' : null}
          </Fragment>
        ))}
      </span>
    </MotionTag>
  )
}

/** One word (or letter): its slice of the progress drives rise and fade. */
function Unit({ text, index, count, progress, onMount, delay }) {
  // Units start one after another but overlap, so the line flows in as a wave.
  const start = (index / count) * 0.55
  const end = Math.min(1, start + 0.45)
  const y = useTransform(progress, [start, end], ['0.45em', '0em'])
  const opacity = useTransform(progress, [start, end], [0.08, 1])

  if (onMount) {
    return (
      <motion.span
        className="split__unit"
        initial={{ y: '0.45em', opacity: 0 }}
        animate={{ y: '0em', opacity: 1 }}
        transition={{ duration: 1.1, ease: EASE, delay: delay + index * 0.05 }}
      >
        {text}
      </motion.span>
    )
  }
  return (
    <motion.span className="split__unit" style={{ y, opacity }}>
      {text}
    </motion.span>
  )
}

// The clip extends past the box so swashes and descenders are not cut off.
const write = { from: 'inset(-60% 100% -60% -15%)', to: 'inset(-60% -15% -60% -15%)' }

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

