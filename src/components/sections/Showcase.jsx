import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import Picture from '../media/Picture'
import Scribble from '../ui/Scribble'
import Checker from '../ui/Checker'
import { Reveal } from '../ui/Reveal'
import { EASE } from '../../lib/motion'
import { projects } from '../../content/company'
import { shots } from '../../content/media'
import './Showcase.css'

/*
 * One slab per live product, cycling through three poster layouts:
 *  - "top":   screen across the top, giant name bottom-left, copy right
 *  - "side":  screen on the left, an orange stripe, copy panel right
 *  - "band":  screen band, giant two-line name circled, copy right
 */
const LAYOUTS = ['top', 'side', 'band']

function Feature({ project, index }) {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], ['-6%', '6%'])
  const layout = LAYOUTS[index % LAYOUTS.length]
  const [first, ...rest] = project.title.split(' ')

  return (
    <article
      ref={ref}
      id={project.slug}
      className={`section section--ink feature feature--${layout}`}
      aria-labelledby={`feature-${project.slug}`}
    >
      <a className="feature__media mono" href={project.url} target="_blank" rel="noopener noreferrer" data-cursor="Visit" tabIndex={-1} aria-hidden="true">
        <motion.span className="feature__img" style={{ y }}>
          <Picture image={shots[project.slug]} sizes="(min-width: 900px) 70vw, 100vw" alt="" />
        </motion.span>
      </a>
      {layout === 'side' && <span className="feature__stripe" aria-hidden="true" />}

      <div className="feature__top" aria-hidden="true">
        <Checker />
        <span className="feature__tag">
          {String(index + 1).padStart(2, '0')} · {project.kind}
        </span>
      </div>

      <h3 id={`feature-${project.slug}`} className="display feature__name">
        <motion.span
          className="feature__first"
          initial={{ y: '60%', opacity: 0 }}
          whileInView={{ y: '0%', opacity: 1 }}
          viewport={{ once: true, margin: '0px 0px -10% 0px' }}
          transition={{ duration: 1, ease: EASE }}
        >
          {first}
          {layout === 'band' && <Scribble variant="circle" />}
        </motion.span>
        {rest.length > 0 && (
          <motion.span
            className="feature__rest"
            initial={{ y: '60%', opacity: 0 }}
            whileInView={{ y: '0%', opacity: 1 }}
            viewport={{ once: true, margin: '0px 0px -10% 0px' }}
            transition={{ duration: 1, ease: EASE, delay: 0.08 }}
          >
            {' '}
            {rest.join(' ')}
          </motion.span>
        )}
        {layout === 'top' && <Scribble variant="swoosh" className="feature__swoosh" />}
      </h3>

      <Reveal className="feature__copy" delay={0.1}>
        <p className="feature__sector">{project.sector}</p>
        <p>{project.summary}</p>
        <p className="feature__solution">{project.solution}</p>
        <a className="feature__link" href={project.url} target="_blank" rel="noopener noreferrer">
          Visit {project.domain}
          <span aria-hidden="true"> ↗</span>
          <span className="visually-hidden"> (opens in a new tab)</span>
        </a>
      </Reveal>
    </article>
  )
}

export default function Showcase() {
  return (
    <div className="showcase">
      {projects.map((p, i) => (
        <Feature key={p.slug} project={p} index={i} />
      ))}
    </div>
  )
}
