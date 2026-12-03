import { useEffect, useRef } from 'react'
import { motion, useInView, useMotionValue, useScroll, useSpring, useTransform, useVelocity, wrap } from 'framer-motion'
import Picture from '../media/Picture'
import { SplitText, Reveal } from '../ui/Reveal'
import { usePrefersReducedMotion } from '../../hooks/useMedia'
import { screens } from '../../content/gallery'
import './ScreenGallery.css'

// Two copies loop seamlessly because one copy (5 cards) is always wider than the viewport.
const COPIES = 2
const SPEEDS = [-1.1, 1.1]

function Card({ item, hidden }) {
  return (
    <figure className="gal__card" aria-hidden={hidden || undefined}>
      <div className="gal__shot">
        <Picture
          image={item.img}
          sizes="(min-width: 900px) 30vw, 70vw"
          alt={hidden ? '' : `${item.product} — ${item.page}`}
          draggable="false"
        />
      </div>
      <figcaption>
        <span>{item.product}</span>
        <span className="gal__page">{item.page}</span>
      </figcaption>
    </figure>
  )
}

/** One drifting row; it only runs a frame loop while on screen. */
function Row({ items, speed, boost, skewX }) {
  const ref = useRef(null)
  const inView = useInView(ref, { margin: '200px 0px' })
  const base = useMotionValue(0)
  const x = useTransform(base, (v) => `${wrap(-100 / COPIES, 0, v)}%`)
  const direction = useRef(1)

  useEffect(() => {
    if (!inView) return undefined
    let raf
    let last = performance.now()
    const tick = (now) => {
      const b = boost.get()
      if (b < 0) direction.current = -1
      else if (b > 0) direction.current = 1
      const move = direction.current * speed * (Math.min(now - last, 100) / 1000)
      last = now
      base.set(base.get() + move * (1 + Math.abs(b)))
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [inView, speed, boost, base])

  return (
    <div ref={ref} className="gal__row">
      <motion.div className="gal__track" style={{ x, skewX }}>
        {Array.from({ length: COPIES }, (_, copy) =>
          items.map((item) => <Card key={`${copy}-${item.key}`} item={item} hidden={copy > 0} />),
        )}
      </motion.div>
    </div>
  )
}

/** Both rows share one scroll-velocity signal for speed and skew. */
function Rows() {
  const { scrollY } = useScroll()
  const velocity = useSpring(useVelocity(scrollY), { damping: 50, stiffness: 400 })
  const boost = useTransform(velocity, [0, 1200], [0, 4], { clamp: false })
  const skewX = useTransform(velocity, [-2500, 2500], [5, -5], { clamp: true })
  return (
    <div className="gal__rows">
      {screens.map((row, r) => (
        <Row key={r} items={row} speed={SPEEDS[r]} boost={boost} skewX={skewX} />
      ))}
    </div>
  )
}

export default function ScreenGallery() {
  const reduced = usePrefersReducedMotion()
  return (
    <section className="section gal" aria-labelledby="gallery-title">
      <div className="container">
        <div className="section-head">
          <div className="section-head__title">
            <p className="label">Inside the products</p>
            <h2 id="gallery-title" className="h2">
              <SplitText text="Screens from" /> <SplitText text="production." className="serif" delay={0.1} />
            </h2>
          </div>
          <Reveal as="p" className="lead" delay={0.2}>
            Real interfaces from Influencer League, MangaDrifter and AiResumeCV — captured from the live
            products, not mock-ups.
          </Reveal>
        </div>
      </div>

      {reduced ? (
        <div className="gal__static">
          {screens.map((row, r) => (
            <div key={r} className="gal__scroller" tabIndex={0} aria-label={`Product screens, row ${r + 1}`}>
              {row.map((item) => (
                <Card key={item.key} item={item} />
              ))}
            </div>
          ))}
        </div>
      ) : (
        <Rows />
      )}
    </section>
  )
}
