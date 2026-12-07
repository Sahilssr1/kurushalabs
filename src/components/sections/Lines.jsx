import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion, useInView, useScroll, useTransform } from 'framer-motion'
import ProductVisual from '../visuals/ProductVisual'
import Picture from '../media/Picture'
import AutoVideo from '../media/AutoVideo'
import Scribble from '../ui/Scribble'
import Checker from '../ui/Checker'
import { SplitText } from '../ui/Reveal'
import { usePrefersReducedMotion } from '../../hooks/useMedia'
import { EASE } from '../../lib/motion'
import { products } from '../../content/products'
import { clips, shots } from '../../content/media'
import './Lines.css'

const pad = (n) => String(n).padStart(2, '0')

/** A line's picture: the live product's recording or real screen, or its illustration. */
function LineVisual({ line, play = false }) {
  const clip = line.project && clips[line.project]
  const shot = line.project && shots[line.project]
  if (clip) {
    return (
      <span className="lines__shot mono">
        <AutoVideo clip={clip} label={`${line.live} — screen recording of the live product`} sizes="(min-width: 1000px) 46vw, 100vw" />
      </span>
    )
  }
  if (shot) {
    return (
      <span className="lines__shot mono">
        <Picture image={shot} sizes="(min-width: 1000px) 46vw, 100vw" alt="" />
      </span>
    )
  }
  return (
    <span className={`lines__pv pv-host${play ? ' pv-play' : ''}`}>
      <ProductVisual type={line.visual} />
    </span>
  )
}

/*
 * Black slab: "Product lines" with its first word circled and a rolling
 * 01 / 06 counter, a band of capabilities that slides sideways with the
 * scroll, then the six lines as giant rows. On desktop a sticky frame beside
 * the rows wipes to the picture of whichever row is passing the middle of
 * the screen (or is hovered); on phones each row carries its own picture.
 */
export default function Lines() {
  const [active, setActive] = useState(0)
  const root = useRef(null)
  const reduced = usePrefersReducedMotion()
  const { scrollYProgress } = useScroll({ target: root, offset: ['start end', 'end start'] })
  const bandX = useTransform(scrollYProgress, [0, 1], ['4%', '-46%'])
  const line = products[active]
  const band = products.flatMap((p) => p.capabilities)

  return (
    <section ref={root} className="section section--ink lines grain" aria-labelledby="lines-title">
      <div className="container lines__head">
        <h2 id="lines-title" className="display lines__title">
          <span className="lines__circled">
            <SplitText text="Product" />
            <Scribble variant="circle" />
          </span>{' '}
          <SplitText text="lines" delay={0.2} />
        </h2>
        <p className="lines__count" aria-hidden="true">
          <span className="lines__count-now">
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.span
                key={active}
                initial={{ y: '100%' }}
                animate={{ y: '0%' }}
                exit={{ y: '-100%' }}
                transition={{ duration: 0.5, ease: EASE }}
              >
                {pad(active + 1)}
              </motion.span>
            </AnimatePresence>
          </span>
          <span className="lines__count-total">/ {pad(products.length)}</span>
        </p>
      </div>

      <div className="lines__band" aria-hidden="true">
        <motion.p style={reduced ? undefined : { x: bandX }}>
          {band.map((c, i) => (
            <span key={i}>
              {c}
              <i>✦</i>
            </span>
          ))}
        </motion.p>
      </div>

      <div className="container lines__layout">
        <ol className="lines__list">
          {products.map((p, i) => (
            <Row key={p.slug} line={p} index={i} active={i === active} onActive={setActive} />
          ))}
        </ol>

        <div className="lines__stage">
          <div className="lines__frame">
            <AnimatePresence initial={false}>
              <motion.div
                key={line.slug}
                className="lines__slide"
                initial={{ clipPath: 'inset(100% 0 0 0)', scale: 1.08 }}
                animate={{ clipPath: 'inset(0% 0 0 0)', scale: 1 }}
                exit={{ opacity: 0, transition: { duration: 0.5, delay: 0.25 } }}
                transition={{ duration: 0.75, ease: EASE }}
              >
                <LineVisual line={line} play />
              </motion.div>
            </AnimatePresence>
            <span className="lines__tag" aria-hidden="true">
              {line.live ? (
                <>
                  <b>Live</b> {line.live}
                </>
              ) : (
                line.category
              )}
            </span>
            <Checker className="lines__checker" />
          </div>
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={line.slug}
              className="lines__caption"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.35, ease: EASE }}
            >
              <p>{line.description}</p>
              <ul>
                {line.capabilities.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  )
}

/** One giant row; it becomes active while crossing the middle of the screen. */
function Row({ line, index, active, onActive }) {
  const ref = useRef(null)
  const centred = useInView(ref, { margin: '-48% 0px -48% 0px' })

  useEffect(() => {
    if (centred) onActive(index)
  }, [centred, index, onActive])

  return (
    <li ref={ref} className={`lines__row${active ? ' is-active' : ''}`}>
      <Link
        to={`/products#${line.slug}`}
        className="lines__link"
        onMouseEnter={() => onActive(index)}
        onFocus={() => onActive(index)}
      >
        <span className="lines__num">{pad(index + 1)}</span>
        <span className="lines__name-wrap">
          <h3 className="lines__name">{line.name}</h3>
          {active && <Scribble variant="swoosh" className="lines__swoosh" />}
        </span>
        <span className="lines__meta">{line.live ? `Live · ${line.live}` : line.category}</span>
        <span className="lines__arrow" aria-hidden="true">
          →
        </span>
      </Link>
      {/* Phones and tablets: the picture and text sit under the row */}
      <motion.div
        className="lines__inline"
        initial={{ clipPath: 'inset(0 0 100% 0)' }}
        whileInView={{ clipPath: 'inset(0 0 0% 0)' }}
        viewport={{ once: true, margin: '0px 0px -15% 0px' }}
        transition={{ duration: 0.9, ease: EASE }}
      >
        <span className="lines__inline-frame">
          <LineVisual line={line} play={active} />
        </span>
        <p>{line.description}</p>
      </motion.div>
    </li>
  )
}
