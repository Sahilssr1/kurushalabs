import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import ServiceGlyph from '../visuals/ServiceGlyph'
import Button from '../ui/Button'
import { SplitText, Reveal } from '../ui/Reveal'
import { EASE } from '../../lib/motion'
import { useTilt } from '../../hooks/useTilt'
import { services } from '../../content/services'
import './Services.css'

const MotionLink = motion.create(Link)

function ServiceCard({ service, index }) {
  const tilt = useTilt(5)
  return (
    <motion.li
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -8% 0px' }}
      transition={{ duration: 1, ease: EASE, delay: (index % 4) * 0.07 }}
    >
      <MotionLink
        to={`/services#${service.slug}`}
        className="service"
        style={tilt.style}
        {...tilt.handlers}
      >
        <span className="service__border" aria-hidden="true" />
        <div className="service__top">
          <span className="service__glyph"><ServiceGlyph slug={service.slug} /></span>
          <span className="service__idx">{String(index + 1).padStart(2, '0')}</span>
        </div>
        <div className="service__body">
          <h3 className="service__title">{service.title}</h3>
          <div className="service__swap">
            <p className="service__summary">{service.summary}</p>
            <div className="service__detail">
              <p>{service.detail}</p>
            </div>
          </div>
        </div>
      </MotionLink>
    </motion.li>
  )
}

export default function Services() {
  return (
    <section id="services" className="section services" aria-labelledby="services-title">
      <div className="container">
        <div className="section-head">
          <div className="section-head__title">
            <p className="label">03 — Our Services</p>
            <h2 id="services-title" className="h2">
              <SplitText text="Engineering services," />
              <br />
              <SplitText text="end to" delay={0.1} /> <SplitText text="end." className="serif" delay={0.15} />
            </h2>
          </div>
          <Reveal className="services__aside" delay={0.2}>
            <p className="lead">
              One team for strategy, design, engineering and operations — so nothing gets lost between
              handovers.
            </p>
            <Button to="/services" variant="ghost" className="btn--small">
              All services
            </Button>
          </Reveal>
        </div>

        <ul className="services__grid">
          {services.map((s, i) => (
            <ServiceCard key={s.slug} service={s} index={i} />
          ))}
        </ul>
      </div>
    </section>
  )
}
