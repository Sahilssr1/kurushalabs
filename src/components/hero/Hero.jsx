import { useRef } from 'react'
import { motion, useMotionValue, useScroll, useSpring, useTransform } from 'framer-motion'
import Button from '../ui/Button'
import Mixed from '../ui/Mixed'
import ProductShot from '../visuals/ProductShot'
import PhoneFrame from '../media/PhoneFrame'
import { useHoverMotion, usePrefersReducedMotion } from '../../hooks/useMedia'
import { EASE } from '../../lib/motion'
import { hero } from '../../content/site'
import { services } from '../../content/services'
import { project, phones } from '../../content/media'
import './Hero.css'

const rise = (delay, y = 24) => ({
  initial: { opacity: 0, y },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 1, ease: EASE, delay },
})

const CARDS = ['back', 'mid', 'front']

/*
 * The cover: a violet slab that says plainly what the studio does, with two
 * calls to action, and a 3D stage of real product screens that tilts gently
 * toward the pointer. A black band of services runs along the bottom. The
 * whole cover, band included, fits the first screen at every size: type is
 * sized by the screen's width and height, and the stage takes the space left.
 */
export default function Hero() {
  const root = useRef(null)
  const hover = useHoverMotion()
  const reduced = usePrefersReducedMotion()

  // Pointer tilt (mouse users only), eased with springs.
  const px = useMotionValue(0)
  const py = useMotionValue(0)
  const spring = { stiffness: 90, damping: 18, mass: 0.6 }
  const rotateY = useSpring(useTransform(px, [-0.5, 0.5], [-20, -6]), spring)
  const rotateX = useSpring(useTransform(py, [-0.5, 0.5], [12, 2]), spring)

  // The stage drifts up and flattens as the hero scrolls away.
  const { scrollYProgress } = useScroll({ target: root, offset: ['start start', 'end start'] })
  const stageY = useTransform(scrollYProgress, [0, 1], ['0%', '-12%'])

  const onMove = (e) => {
    if (!hover || !root.current) return
    const r = root.current.getBoundingClientRect()
    px.set((e.clientX - r.left) / r.width - 0.5)
    py.set((e.clientY - r.top) / r.height - 0.5)
  }
  const onLeave = () => {
    px.set(0)
    py.set(0)
  }

  const stage = hero.stage.map(project).filter(Boolean)
  const phone = phones[stage[stage.length - 1]?.slug]

  return (
    <section
      ref={root}
      className="hero section--brand grain"
      aria-labelledby="hero-title"
      onPointerMove={onMove}
      onPointerLeave={onLeave}
    >
      <div className="container hero__grid">
        <div className="hero__copy">
          <h1 id="hero-title" className="h1 hero__title">
            <Mixed parts={hero.title} animateOnMount delay={0.2} />
          </h1>
          <motion.p className="lead hero__lead" {...rise(0.6)}>
            {hero.lead}
          </motion.p>
          <motion.div className="hero__actions" {...rise(0.75)}>
            <Button to={hero.primary.to}>{hero.primary.label}</Button>
            <Button to={hero.secondary.to} variant="ghost">
              {hero.secondary.label}
            </Button>
          </motion.div>
        </div>

        <motion.div className="hero__stage" style={reduced ? undefined : { y: stageY }} aria-hidden="true">
          <motion.div
            className="hero__rig"
            style={hover ? { rotateX, rotateY } : { rotateX: 7, rotateY: -13 }}
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.4, ease: EASE, delay: 0.3 }}
          >
            {stage.map((p, i) => (
              <div key={p.slug} className={`hero__card hero__card--${CARDS[i]}`}>
                <motion.div className="hero__float" {...rise(0.45 + i * 0.15, 60)}>
                  <ProductShot
                    slug={p.slug}
                    title={p.title}
                    domain={p.domain}
                    still
                    priority={i === stage.length - 1}
                    sizes="(min-width: 1000px) 32vw, 70vw"
                  />
                </motion.div>
              </div>
            ))}
            {phone && (
              <div className="hero__card hero__card--phone">
                <motion.div className="hero__float" {...rise(0.95, 80)}>
                  <PhoneFrame image={phone} alt="" />
                </motion.div>
              </div>
            )}
            {hero.badges.map((b, i) => (
              <span key={b} className={`hero__badge-pos hero__badge-pos--${i + 1}`}>
                <motion.span
                  className="hero__badge"
                  initial={{ opacity: 0, scale: 0.6 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.8, ease: EASE, delay: 1.1 + i * 0.12 }}
                >
                  {b}
                </motion.span>
              </span>
            ))}
          </motion.div>
        </motion.div>
      </div>

      <div className="hero__band section--ink">
        <div className="marquee">
          {[0, 1].map((copy) => (
            <ul
              key={copy}
              className="marquee__group"
              aria-label={copy === 0 ? 'Our services' : undefined}
              aria-hidden={copy > 0 || undefined}
            >
              {services.map((s) => (
                <li key={s.slug}>
                  {s.title}
                  <span aria-hidden="true">✦</span>
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </section>
  )
}
