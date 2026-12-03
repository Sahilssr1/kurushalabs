import { useRef } from 'react'
import {
  motion,
  useAnimationFrame,
  useInView,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
} from 'framer-motion'
import { SplitText, Reveal } from '../ui/Reveal'
import { usePrefersReducedMotion } from '../../hooks/useMedia'
import { screens } from '../../content/media'
import './ScreenGallery.css'

const COPIES = 3
const wrap = (min, max, v) => {
  const range = max - min
  return ((((v - min) % range) + range) % range) + min
}

function Card({ item, hidden }) {
  return (
    <figure className="gal__card" aria-hidden={hidden || undefined}>
      <div className="gal__shot">
        <picture>
          <source type="image/avif" srcSet={item.img.avif} sizes="(min-width: 900px) 30vw, 70vw" />
          <img
            src={item.img.src}
            srcSet={item.img.webp}
            sizes="(min-width: 900px) 30vw, 70vw"
            width={item.img.w}
            height={item.img.h}
            alt={hidden ? '' : `${item.product} — ${item.page}`}
            loading="lazy"
            decoding="async"
            draggable="false"
          />
        </picture>
      </div>
      <figcaption>
        <span>{item.product}</span>
        <span className="gal__page">{item.page}</span>
      </figcaption>
    </figure>
  )
}

/** One drifting row whose speed and skew follow scroll velocity. */
function Row({ items, speed }) {
  const ref = useRef(null)
  const inView = useInView(ref, { margin: '200px 0px' })
  const base = useMotionValue(0)
  const { scrollY } = useScroll()
  const velocity = useSpring(useVelocity(scrollY), { damping: 50, stiffness: 400 })
  const boost = useTransform(velocity, [0, 1200], [0, 4], { clamp: false })
  const skewX = useTransform(velocity, [-2500, 2500], [5, -5], { clamp: true })
  const x = useTransform(base, (v) => `${wrap(-100 / COPIES, 0, v)}%`)
  const direction = useRef(1)

  useAnimationFrame((_, delta) => {
    if (!inView) return
    const b = boost.get()
    if (b < 0) direction.current = -1
    else if (b > 0) direction.current = 1
    let move = direction.current * speed * (delta / 1000)
    move += move * Math.abs(b)
    base.set(base.get() + move)
  })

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

export default function ScreenGallery({ label = 'Inside the products' }) {
  const reduced = usePrefersReducedMotion()
  return (
    <section className="section gal" aria-labelledby="gallery-title">
      <div className="container">
        <div className="section-head">
          <div className="section-head__title">
            <p className="label">{label}</p>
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
        <div className="gal__rows">
          <Row items={screens[0]} speed={-1.1} />
          <Row items={screens[1]} speed={1.1} />
        </div>
      )}
    </section>
  )
}
