import { motion } from 'framer-motion'
import Picture from '../media/Picture'
import Scribble from '../ui/Scribble'
import Checker from '../ui/Checker'
import { Reveal } from '../ui/Reveal'
import { EASE } from '../../lib/motion'
import { about, company } from '../../content/site'
import { principles } from '../../content/company'
import { project, shots } from '../../content/media'
import './Manifesto.css'

/*
 * Black slab: two rows of giant words with a product screen set into each
 * row between them, a swoosh, and three principles in columns underneath.
 */
export default function Manifesto() {
  const words = about.rows.flat().filter((p) => typeof p === 'string')
  return (
    <section className="section section--ink manifesto grain" aria-labelledby="manifesto-title">
      <div className="container">
        <h2 id="manifesto-title" className="visually-hidden">
          {words.join(' ')}
        </h2>
        <div className="manifesto__rows" aria-hidden="true">
          {about.rows.map((row, r) => (
            <div key={r} className="manifesto__row display">
              {row.map((part, i) =>
                typeof part === 'string' ? (
                  <motion.span
                    key={i}
                    className="manifesto__word"
                    initial={{ y: '100%' }}
                    whileInView={{ y: '0%' }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, ease: EASE, delay: r * 0.12 + i * 0.05 }}
                  >
                    {part}
                  </motion.span>
                ) : (
                  <motion.span
                    key={i}
                    className="manifesto__img mono"
                    initial={{ clipPath: 'inset(0 50% 0 50%)' }}
                    whileInView={{ clipPath: 'inset(0 0% 0 0%)' }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.2, ease: EASE, delay: 0.3 + r * 0.15 }}
                  >
                    <Picture image={shots[part.image]} sizes="(min-width: 900px) 24vw, 30vw" alt="" />
                  </motion.span>
                ),
              )}
            </div>
          ))}
          <Scribble variant="swoosh" className="manifesto__swoosh" />
        </div>

        <ul className="manifesto__cols">
          {principles.slice(0, 3).map((p, i) => (
            <Reveal as="li" key={p.title} delay={i * 0.08}>
              <h3>{p.title}</h3>
              <p>{p.text}</p>
            </Reveal>
          ))}
        </ul>

        <div className="manifesto__foot">
          <Checker />
          <p className="manifesto__label">
            {about.label}: {['influencer-league', 'mangadrifter', 'airesumecv'].map((s) => project(s)?.title).join(', ')}
          </p>
          <p className="manifesto__brand">
            {company.name} {company.founded}
          </p>
        </div>
      </div>
    </section>
  )
}
