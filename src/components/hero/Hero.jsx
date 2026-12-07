import { motion } from 'framer-motion'
import { LogoMark } from '../ui/Logo'
import Checker from '../ui/Checker'
import Picture from '../media/Picture'
import { SplitText } from '../ui/Reveal'
import { EASE } from '../../lib/motion'
import { company, hero } from '../../content/site'
import { project, shots } from '../../content/media'
import './Hero.css'

const rise = (delay, y = 40) => ({
  initial: { opacity: 0, y },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 1.1, ease: EASE, delay },
})

/*
 * The cover: an orange slab with one giant worn-print word, a script line
 * written across it, small poster labels in the corners and along the edges,
 * and the K mark standing in black at the bottom right like a silhouette,
 * cropped by the bottom edge.
 */
export default function Hero() {
  const latest = project(hero.latest.project)
  const shot = shots[hero.latest.project]

  return (
    <section className="hero section--orange grain" aria-labelledby="hero-title">
      <div className="hero__corners container" aria-hidden="true">
        <span>{hero.corners[0]}</span>
        <span className="hero__year">Est. {company.founded}</span>
        <span>{hero.corners[1]}</span>
      </div>

      <h1 id="hero-title" className="hero__title">
        <SplitText text={hero.giant} className="hero__giant grunge" animateOnMount delay={0.15} />
        <motion.span
          className="script hero__script"
          initial={{ opacity: 0, clipPath: 'inset(0 100% 0 0)' }}
          animate={{ opacity: 1, clipPath: 'inset(0 0% 0 0)' }}
          transition={{ duration: 1.6, ease: EASE, delay: 0.6 }}
        >
          {hero.script}
        </motion.span>
      </h1>

      <ul className="hero__edges" aria-hidden="true">
        {hero.edges.map((e) => (
          <li key={e}>{e}</li>
        ))}
      </ul>

      <div className="hero__bottom">
        <motion.p className="hero__lead" {...rise(0.8, 20)}>
          {hero.lead}
        </motion.p>
        {latest && (
          <motion.a className="hero__latest section--ink section--keep" href={latest.url} target="_blank" rel="noopener noreferrer" {...rise(0.95, 20)}>
            <span className="hero__latest-label">{hero.latest.label}</span>
            {shot && (
              <span className="hero__latest-img mono">
                <Picture image={shot} sizes="192px" alt="" />
              </span>
            )}
            <span className="hero__latest-name">{latest.title}</span>
            <span className="hero__latest-kind">
              {latest.kind} · {latest.domain}
              <span className="visually-hidden"> (opens in a new tab)</span>
            </span>
          </motion.a>
        )}
        <Checker className="hero__checker" />
        {/* In the layout (not floating), so the headline and card can never run into it */}
        <motion.div className="hero__mark" aria-hidden="true" {...rise(0.4, 120)}>
          <LogoMark mono />
        </motion.div>
      </div>
    </section>
  )
}
