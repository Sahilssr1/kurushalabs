import { lazy, Suspense, useEffect, useRef, useState } from 'react'
import { motion, useMotionValue, useScroll, useSpring, useTransform } from 'framer-motion'
import Button from '../ui/Button'
import { SplitText } from '../ui/Reveal'
import { EASE } from '../../lib/motion'
import { useFinePointer, useIsMobile, usePrefersReducedMotion } from '../../hooks/useMedia'
import { useTheme } from '../../lib/theme'
import './Hero.css'

const HeroScene = lazy(() => import('./HeroScene'))

function supportsWebGL() {
  try {
    const c = document.createElement('canvas')
    return !!(window.WebGLRenderingContext && (c.getContext('webgl2') || c.getContext('webgl')))
  } catch {
    return false
  }
}

const CAPABILITIES = ['SaaS', 'Web', 'Mobile', 'AI', 'Automation', 'Cloud']

export default function Hero() {
  const section = useRef(null)
  const pointer = useRef({ x: 0, y: 0 })
  const fine = useFinePointer()
  const mobile = useIsMobile()
  const reduced = usePrefersReducedMotion()
  const dark = useTheme() === 'dark'
  const [webgl] = useState(supportsWebGL)
  const [inView, setInView] = useState(true)
  const [sceneReady, setSceneReady] = useState(false)

  // Pointer → spring motion values for the HTML glass panels.
  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  const sx = useSpring(mx, { stiffness: 60, damping: 18 })
  const sy = useSpring(my, { stiffness: 60, damping: 18 })
  const near = { x: useTransform(sx, (v) => v * 26), y: useTransform(sy, (v) => v * 20) }
  const mid = { x: useTransform(sx, (v) => v * -16), y: useTransform(sy, (v) => v * -12) }
  const far = { x: useTransform(sx, (v) => v * 10), y: useTransform(sy, (v) => v * -18) }

  // Scroll-out: content drifts up and fades as the hero leaves.
  const { scrollYProgress } = useScroll({ target: section, offset: ['start start', 'end start'] })
  const contentY = useTransform(scrollYProgress, [0, 1], ['0%', '-18%'])
  const contentOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0])
  const panelsY = useTransform(scrollYProgress, [0, 1], ['0%', '-30%'])

  useEffect(() => {
    const el = section.current
    if (!el) return undefined
    const io = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: 0 })
    io.observe(el)
    return () => io.disconnect()
  }, [])

  useEffect(() => {
    if (!fine || reduced) return undefined
    const el = section.current
    let raf = 0
    const onMove = (e) => {
      const nx = (e.clientX / window.innerWidth) * 2 - 1
      const ny = (e.clientY / window.innerHeight) * 2 - 1
      pointer.current.x = nx
      pointer.current.y = ny
      mx.set(nx)
      my.set(ny)
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(() => {
        el?.style.setProperty('--mx', `${e.clientX}px`)
        el?.style.setProperty('--my', `${e.clientY}px`)
      })
    }
    window.addEventListener('pointermove', onMove, { passive: true })
    return () => {
      window.removeEventListener('pointermove', onMove)
      cancelAnimationFrame(raf)
    }
  }, [fine, reduced, mx, my])

  const frameloop = !inView ? 'never' : reduced ? 'demand' : 'always'

  return (
    <section ref={section} className="hero" aria-labelledby="hero-title">
      <div className="hero__bg" aria-hidden="true">
        <div className="hero__grid" />
        <div className="hero__spot" />
        <div className="hero__horizon" />
      </div>

      <div className={`hero__scene ${sceneReady ? 'is-ready' : ''}`} aria-hidden="true">
        {webgl ? (
          <Suspense fallback={null}>
            <HeroScene
              pointer={pointer}
              frameloop={frameloop}
              compact={mobile}
              dark={dark}
              onReady={() => setSceneReady(true)}
            />
          </Suspense>
        ) : (
          <div className="hero__fallback" />
        )}
      </div>

      {/* Floating interface fragments — illustrative, layered at three depths */}
      <motion.div className="hero__panels" style={{ y: panelsY }} aria-hidden="true">
        <motion.div className="hero__panel hero__panel--deploy" style={near}>
          <motion.div
            className="glass"
            initial={{ opacity: 0, y: 30, rotateX: 18 }}
            animate={{ opacity: 1, y: 0, rotateX: 0 }}
            transition={{ duration: 1.2, ease: EASE, delay: 1.1 }}
          >
            <div className="glass__bar">
              <span className="glass__dots"><i /><i /><i /></span>
              <span>kurusa-labs / production</span>
            </div>
            <ul className="deploy">
              <li><span className="deploy__ok" />influencerleague.in<em>live</em></li>
              <li><span className="deploy__ok" />mangadrifter.com<em>live</em></li>
              <li><span className="deploy__ok" />airesumcv.online<em>live</em></li>
            </ul>
            <div className="deploy__progress"><span /></div>
          </motion.div>
        </motion.div>

        <motion.div className="hero__panel hero__panel--code" style={mid}>
          <motion.div
            className="glass glass--code"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, ease: EASE, delay: 1.3 }}
          >
            <code>
              <span className="c-k">const</span> product = <span className="c-k">await</span> build({'{'}
              <br />
              &nbsp;&nbsp;idea, <span className="c-p">design</span>, <span className="c-p">scale</span>
              <br />
              {'}'})<span className="caret" />
            </code>
          </motion.div>
        </motion.div>

        <motion.div className="hero__panel hero__panel--flow" style={far}>
          <motion.div
            className="glass glass--flow"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.2, ease: EASE, delay: 1.5 }}
          >
            <span>Design</span>
            <i />
            <span>Develop</span>
            <i />
            <span className="is-on">Deploy</span>
          </motion.div>
        </motion.div>
      </motion.div>

      <motion.div className="hero__content container" style={{ y: contentY, opacity: contentOpacity }}>
        <motion.p
          className="label hero__eyebrow"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: EASE, delay: 0.2 }}
        >
          Product Engineering Company
        </motion.p>

        <h1 id="hero-title" className="hero__title">
          {/* A violet stroke that draws itself behind the headline */}
          <svg className="hero__squiggle" viewBox="0 0 600 200" aria-hidden="true" focusable="false">
            <motion.path
              d="M12 158C92 70 168 34 214 78s-6 104 46 98 64-120 128-128 70 92 128 84 58-74 72-96"
              fill="none"
              stroke="currentColor"
              strokeWidth="24"
              strokeLinecap="round"
              strokeLinejoin="round"
              initial={{ pathLength: reduced ? 1 : 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 1.6, ease: EASE, delay: 0.9 }}
            />
          </svg>
          <span className="hero__line">
            <SplitText text="Engineering" animateOnMount delay={0.3} />
          </span>
          <span className="hero__line">
            <SplitText text="Digital Products." animateOnMount delay={0.4} stagger={0.08} />
          </span>
          <span className="hero__line hero__line--second">
            <SplitText text="Building" animateOnMount delay={0.6} />{' '}
            <SplitText text="What’s Next." by="char" className="serif hero__accent" animateOnMount delay={0.72} stagger={0.035} />
          </span>
        </h1>

        <div className="hero__foot">
          <motion.p
            className="hero__lead"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: EASE, delay: 1.05 }}
          >
            We design, develop, and scale intelligent digital products and technology solutions that help
            businesses move faster, work smarter, and grow.
          </motion.p>
          <motion.div
            className="hero__ctas"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: EASE, delay: 1.2 }}
          >
            <Button to="/products">Explore Our Products</Button>
            <Button to="/contact" variant="ghost">
              Let’s Build Something
            </Button>
          </motion.div>
        </div>
      </motion.div>

      <motion.div
        className="hero__bottom container"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.6 }}
      >
        <a href="#intro" className="hero__scroll" aria-label="Scroll to introduction">
          <span className="hero__scroll-track"><span /></span>
          Scroll
        </a>
        <ul className="hero__caps" aria-label="What we build">
          {CAPABILITIES.map((c) => (
            <li key={c}>{c}</li>
          ))}
        </ul>
      </motion.div>
    </section>
  )
}
