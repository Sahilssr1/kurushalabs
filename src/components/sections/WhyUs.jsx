import { motion } from 'framer-motion'
import { SplitText } from '../ui/Reveal'
import { EASE } from '../../lib/motion'
import { principles } from '../../content/company'
import './WhyUs.css'

export default function WhyUs({ label = '05 — Why Kurusha Labs' }) {
  return (
    <section id="why" className="section section--paper why" aria-labelledby="why-title">
      <div className="container">
        <div className="why__head">
          <p className="label">{label}</p>
          <h2 id="why-title" className="why__title">
            <SplitText text="Built like a product company." />
            <br />
            <SplitText text="Because we are one." className="serif" delay={0.2} />
          </h2>
        </div>

        <ol className="why__list">
          {principles.map((p, i) => (
            <motion.li
              key={p.title}
              className="why__item"
              tabIndex={0}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '0px 0px -10% 0px' }}
              transition={{ duration: 0.9, ease: EASE, delay: i * 0.05 }}
            >
              <span className="why__idx">{String(i + 1).padStart(2, '0')}</span>
              <h3 className="why__name">
                <span>{p.title}</span>
              </h3>
              <p className="why__text">{p.text}</p>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  )
}
