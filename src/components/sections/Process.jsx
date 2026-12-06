import { motion } from 'framer-motion'
import { EASE } from '../../lib/motion'
import { process } from '../../content/company'
import './Process.css'

/* Bold solid marks, one per step, drawn on a 100×100 grid. */
const ICONS = [
  // Discover: a lens with a solid core
  <g key="d"><circle cx="50" cy="50" r="36" fill="none" stroke="currentColor" strokeWidth="14" /><circle cx="50" cy="50" r="13" /></g>,
  // Strategize: a staircase
  <path key="s" d="M8 92V70h22V48h22V26h22V8h18v84z" />,
  // Design: a circle over a square
  <g key="ds"><rect x="8" y="34" width="58" height="58" /><circle cx="64" cy="36" r="28" fill="none" stroke="currentColor" strokeWidth="12" /></g>,
  // Develop: brackets
  <path key="dv" d="M36 14 6 50l30 36M64 14l30 36-30 36" fill="none" stroke="currentColor" strokeWidth="14" strokeLinejoin="miter" />,
  // Launch: an arrow leaving a base
  <g key="l"><path d="M50 4 86 44H62v30H38V44H14z" /><rect x="14" y="84" width="72" height="12" /></g>,
  // Scale: rising bars
  <g key="sc"><rect x="6" y="62" width="22" height="32" /><rect x="39" y="38" width="22" height="56" /><rect x="72" y="8" width="22" height="86" /></g>,
]

export default function Process() {
  return (
    <section id="approach" className="section process" aria-labelledby="process-title">
      <div className="container">
        <h2 id="process-title" className="label process__label">How we work</h2>
      </div>
      <ol className="process__grid">
        {process.map((p, i) => (
          <motion.li
            key={p.step}
            className="process__cell"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, margin: '0px 0px -10% 0px' }}
            transition={{ duration: 0.9, ease: EASE, delay: (i % 3) * 0.08 }}
          >
            <h3 className="process__step">{p.step}</h3>
            <p className="process__text">{p.text}</p>
            <svg className="process__icon" viewBox="0 0 100 100" aria-hidden="true" focusable="false" fill="currentColor">
              {ICONS[i % ICONS.length]}
            </svg>
            <span className="process__num" aria-hidden="true">({i + 1})</span>
          </motion.li>
        ))}
      </ol>
    </section>
  )
}
