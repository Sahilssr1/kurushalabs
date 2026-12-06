import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import ServiceGlyph from '../visuals/ServiceGlyph'
import ArrowRight from '../ui/ArrowRight'
import { EASE } from '../../lib/motion'
import { servicesStatement } from '../../content/services'
import './WhatWeDo.css'

/* A one-sentence summary of the services, set large with line icons inline. */
export default function WhatWeDo() {
  return (
    <section className="section wwd" aria-labelledby="wwd-title">
      <div className="container wwd__grid">
        <p className="label">What we do</p>
        <div>
          <h2 id="wwd-title" className="wwd__statement">
            {servicesStatement.map((part, i) => (
              <motion.span
                key={i}
                className="wwd__part"
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '0px 0px -10% 0px' }}
                transition={{ duration: 0.8, ease: EASE, delay: i * 0.04 }}
              >
                {typeof part === 'string' ? (
                  part
                ) : (
                  <span className="wwd__glyph" aria-hidden="true">
                    <ServiceGlyph slug={part.glyph} strokeWidth={2.4} />
                  </span>
                )}
              </motion.span>
            ))}
          </h2>
          <Link to="/services" className="big-link wwd__more">
            Discover more
            <ArrowRight />
          </Link>
        </div>
      </div>
    </section>
  )
}
