import { useEffect, useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import ServiceGlyph from '../visuals/ServiceGlyph'
import Button from '../ui/Button'
import { SplitText, Reveal } from '../ui/Reveal'
import { EASE } from '../../lib/motion'
import { services } from '../../content/services'
import './Services.css'

const pad = (n) => String(n).padStart(2, '0')
// The stage card cycles through three fills: violet, ink and tinted ivory.
const tone = (i) => ['violet', 'ink', 'paper'][i % 3]

/* The illustration card for one service: a large glyph, its index and summary. */
function Card({ service, index, total }) {
  return (
    <div className={`svc-card svc-card--${tone(index)}`}>
      <span className="svc-card__count">
        {pad(index + 1)} / {pad(total)}
      </span>
      <span className="svc-card__glyph">
        <ServiceGlyph slug={service.slug} strokeWidth={1.1} />
      </span>
      <p className="svc-card__summary">{service.summary}</p>
    </div>
  )
}

function Service({ service, index, total, active, onEnter }) {
  const ref = useRef(null)
  // "Active" while the item crosses the middle band of the viewport.
  const centred = useInView(ref, { margin: '-45% 0px -45% 0px' })
  useEffect(() => {
    if (centred) onEnter(index)
  }, [centred, index, onEnter])

  return (
    <motion.li
      ref={ref}
      className={`svc__item${active ? ' is-active' : ''}`}
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -10% 0px' }}
      transition={{ duration: 0.9, ease: EASE }}
    >
      {/* Small screens: each service carries its own card */}
      <div className="svc__mini" aria-hidden="true">
        <Card service={service} index={index} total={total} />
      </div>
      <div className="svc__text">
        <span className="svc__num">{pad(index + 1)}</span>
        <h3 className="svc__title">{service.title}</h3>
        <p className="svc__desc">{service.detail}</p>
        <ul className="svc__deliv" aria-label={`${service.title} deliverables`}>
          {service.deliverables.map((d) => (
            <li key={d}>{d}</li>
          ))}
        </ul>
        <Button to={`/services#${service.slug}`} className="btn--small" aria-label={`Learn more about ${service.title}`}>
          Learn more
        </Button>
      </div>
    </motion.li>
  )
}

/*
 * Services as a scrolling list beside a sticky stage (desktop): the service
 * crossing the middle of the viewport is "active" — full strength in the list,
 * and its card is shown on the stage. Small screens get a plain stacked list.
 */
export default function Services() {
  const [active, setActive] = useState(0)

  return (
    <section id="services" className="section services" aria-labelledby="services-title">
      <div className="container">
        <header className="services__head">
          <p className="label">Our services</p>
          <h2 id="services-title" className="h2">
            <SplitText text="Engineering services," />
            <br />
            <SplitText text="end to" delay={0.1} /> <SplitText text="end." className="serif" delay={0.15} />
          </h2>
          <Reveal as="p" className="lead" delay={0.2}>
            One team for strategy, design, engineering and operations — so nothing gets lost between
            handovers.
          </Reveal>
        </header>

        <div className="svc">
          <ol className="svc__list">
            {services.map((s, i) => (
              <Service
                key={s.slug}
                service={s}
                index={i}
                total={services.length}
                active={i === active}
                onEnter={setActive}
              />
            ))}
          </ol>

          <div className="svc__stage" aria-hidden="true">
            {services.map((s, i) => (
              <div key={s.slug} className={`svc__layer${i === active ? ' is-active' : ''}`}>
                <Card service={s} index={i} total={services.length} />
              </div>
            ))}
          </div>
        </div>

        <div className="services__more">
          <Button to="/services" variant="ghost">
            All services
          </Button>
        </div>
      </div>
    </section>
  )
}
