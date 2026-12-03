import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import Button from '../ui/Button'
import { SplitText } from '../ui/Reveal'
import ShaderGradient from '../visuals/ShaderGradient'
import { contact } from '../../content/site'
import './CallToAction.css'

export default function CallToAction({ label = '08 — Let’s Talk' }) {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'center center'] })
  const scale = useTransform(scrollYProgress, [0, 1], [0.92, 1])
  const radius = useTransform(scrollYProgress, [0, 1], [64, 28])

  return (
    <section ref={ref} className="cta" aria-labelledby="cta-title">
      <div className="container">
        <motion.div className="cta__card" style={{ scale, borderRadius: radius }}>
          <ShaderGradient className="cta__shader" />
          <div className="cta__badge" aria-hidden="true">
            <svg viewBox="0 0 120 120">
              <defs>
                <path id="cta-circle" d="M60 60m-46 0a46 46 0 1 1 92 0a46 46 0 1 1-92 0" />
              </defs>
              <text>
                <textPath href="#cta-circle">Start a project · Start a project · Start a project · </textPath>
              </text>
            </svg>
            <span>
              <svg viewBox="0 0 16 16" width="22" height="22">
                <path d="M3 13 13 3M5 3h8v8" fill="none" stroke="currentColor" strokeWidth="1.6" />
              </svg>
            </span>
          </div>

          <p className="label cta__label">{label}</p>
          <h2 id="cta-title" className="cta__title">
            <SplitText text="Have an Idea?" />
            <br />
            <SplitText text="Let’s Engineer It." className="serif" delay={0.15} />
          </h2>
          <div className="cta__foot">
            <p>
              Whether it is a new product, a platform that needs to scale or a process that should run
              itself — tell us about it. We will reply with clear next steps.
            </p>
            <div className="cta__actions">
              <Button to="/contact" variant="dark">
                Start a Project
              </Button>
              <a className="cta__mail link-arrow" href={`mailto:${contact.email}`}>
                {contact.email}
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
