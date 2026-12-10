import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import ProductShot from '../visuals/ProductShot'
import PhoneFrame from '../media/PhoneFrame'
import SectionHead from '../ui/SectionHead'
import Button from '../ui/Button'
import { Reveal } from '../ui/Reveal'
import { EASE } from '../../lib/motion'
import { projects } from '../../content/company'
import { phones } from '../../content/media'
import { workPage } from '../../content/products'
import './Projects.css'

/** One case study: the product's screen (and phone) beside what, why and how. */
function Project({ project, index }) {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], ['3%', '-3%'])
  const phoneY = useTransform(scrollYProgress, [0, 1], ['18%', '-12%'])
  const phone = phones[project.slug]

  return (
    <article
      id={project.slug}
      ref={ref}
      className={`project${index % 2 ? ' project--flip' : ''}`}
      aria-labelledby={`project-${project.slug}`}
    >
      <motion.div
        className={`project__media section--ink section--keep${phone ? ' project__media--phone' : ''}`}
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '0px 0px -15% 0px' }}
        transition={{ duration: 1.1, ease: EASE }}
      >
        <motion.div className="project__frame" style={{ y }}>
          <ProductShot slug={project.slug} title={project.title} domain={project.domain} />
        </motion.div>
        {phone && (
          <motion.div className="project__phone" style={{ y: phoneY }}>
            <PhoneFrame image={phone} alt={`${project.title} on a phone`} />
          </motion.div>
        )}
      </motion.div>

      <div className="project__info">
        <Reveal className="project__top">
          <span className="project__idx">{String(index + 1).padStart(2, '0')}</span>
          <span>{project.sector}</span>
        </Reveal>
        <Reveal as="h3" id={`project-${project.slug}`} className="display project__title" delay={0.05}>
          {project.title}
        </Reveal>
        <Reveal as="p" className="project__summary" delay={0.1}>
          {project.summary}
        </Reveal>
        <Reveal as="dl" className="project__details" delay={0.15}>
          <div>
            <dt>The challenge</dt>
            <dd>{project.problem}</dd>
          </div>
          <div>
            <dt>What we built</dt>
            <dd>{project.solution}</dd>
          </div>
          <div>
            <dt>Key features</dt>
            <dd>
              <ul className="ticks">
                {project.capabilities.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
            </dd>
          </div>
          <div>
            <dt>Technology</dt>
            <dd className="project__stack">
              {project.stack.map((s) => (
                <span key={s} className="tag">
                  {s}
                </span>
              ))}
            </dd>
          </div>
        </Reveal>
        <Reveal className="project__foot" delay={0.2}>
          <Button href={project.url} target="_blank" rel="noopener noreferrer" variant="primary" className="btn--small">
            Visit {project.domain}
            <span className="visually-hidden"> (opens in a new tab)</span>
          </Button>
          <span className="project__status">
            <span className="project__live" aria-hidden="true" />
            {project.status}
          </span>
        </Reveal>
      </div>
    </article>
  )
}

/* The /work case studies: each live product with its screen, story and stack. */
export default function Projects({ id = 'case-studies' }) {
  if (!projects.length) return null
  return (
    <section id={id} className="section projects" aria-labelledby={`${id}-title`}>
      <div className="container">
        <SectionHead id={`${id}-title`} label={workPage.caseLabel} title={workPage.caseTitle} lead={workPage.caseLead} />
        <div className="projects__list">
          {projects.map((p, i) => (
            <Project key={p.slug} project={p} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
