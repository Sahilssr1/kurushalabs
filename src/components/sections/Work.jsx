import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { motion, useScroll, useTransform } from 'framer-motion'
import ProductShot from '../visuals/ProductShot'
import SectionHead from '../ui/SectionHead'
import Button from '../ui/Button'
import { usePrefersReducedMotion } from '../../hooks/useMedia'
import { projects } from '../../content/company'
import { workPage } from '../../content/products'
import './Work.css'

/** One case-study card; it sticks while the next one slides over it. */
function WorkCard({ project, index, count, progress, reduced }) {
  // Cards already covered shrink and dim slightly, like a stack of slides.
  const start = index / count
  const scale = useTransform(progress, [start, 1], [1, 1 - (count - index - 1) * 0.04])
  const shade = useTransform(progress, [start, 1], [0, (count - index - 1) * 0.22])

  return (
    <li className="work__item" style={{ '--i': index }}>
      <motion.article
        className="work-card section--ink section--keep"
        style={reduced ? undefined : { scale }}
        aria-labelledby={`work-${project.slug}`}
      >
        {!reduced && <motion.span className="work-card__shade" style={{ opacity: shade }} aria-hidden="true" />}
        <div className="work-card__info">
          <p className="work-card__meta">
            <span>{String(index + 1).padStart(2, '0')}</span>
            {project.sector}
          </p>
          <h3 id={`work-${project.slug}`} className="display work-card__title">
            {project.title}
          </h3>
          <p className="work-card__summary">{project.summary}</p>
          <dl className="work-card__facts">
            <div>
              <dt>The challenge</dt>
              <dd>{project.problem}</dd>
            </div>
            <div>
              <dt>What we built</dt>
              <dd>{project.solution}</dd>
            </div>
          </dl>
          <ul className="work-card__stack" aria-label="Technology">
            {project.stack.map((s) => (
              <li key={s} className="tag">
                {s}
              </li>
            ))}
          </ul>
          <div className="work-card__actions">
            <Button href={project.url} target="_blank" rel="noopener noreferrer" variant="brand" className="btn--small">
              Visit {project.domain}
              <span className="visually-hidden"> (opens in a new tab)</span>
            </Button>
            <Link to={`/work#${project.slug}`} className="link-arrow">
              Case study
              <svg viewBox="0 0 16 16" width="12" height="12" aria-hidden="true">
                <path d="M2 8h11M9 4l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.6" />
              </svg>
            </Link>
          </div>
        </div>
        <div className="work-card__media">
          <ProductShot slug={project.slug} title={project.title} domain={project.domain} sizes="(min-width: 1000px) 46vw, 100vw" />
        </div>
      </motion.article>
    </li>
  )
}

/*
 * Selected work: the three live products as stacked case-study cards. On
 * wide screens each card sticks below the header while the next slides over
 * it; on phones they simply follow one another.
 */
export default function Work() {
  const list = useRef(null)
  const reduced = usePrefersReducedMotion()
  const { scrollYProgress } = useScroll({ target: list, offset: ['start start', 'end end'] })

  return (
    <section id="work" className="section work" aria-labelledby="work-title">
      <div className="container">
        <SectionHead id="work-title" label={workPage.homeLabel} title={workPage.homeTitle} lead={workPage.homeLead}>
          <Button to="/work" variant="ghost">
            All our work
          </Button>
        </SectionHead>

        <ol ref={list} className="work__list">
          {projects.map((p, i) => (
            <WorkCard key={p.slug} project={p} index={i} count={projects.length} progress={scrollYProgress} reduced={reduced} />
          ))}
        </ol>
      </div>
    </section>
  )
}
