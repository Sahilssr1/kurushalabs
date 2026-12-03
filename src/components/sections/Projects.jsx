import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import ProductShot from '../visuals/ProductShot'
import PhoneFrame from '../media/PhoneFrame'
import { SplitText, Reveal } from '../ui/Reveal'
import { EASE } from '../../lib/motion'
import { projects } from '../../content/company'
import { clips, phones } from '../../content/media'
import './Projects.css'

function Project({ project, index }) {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], ['4%', '-4%'])
  const phoneY = useTransform(scrollYProgress, [0, 1], ['22%', '-14%'])
  const phone = phones[project.slug]

  return (
    <article
      id={project.slug}
      ref={ref}
      className={`project ${index % 2 ? 'project--flip' : ''}`}
      aria-labelledby={`project-${project.slug}`}
    >
      <motion.div
        className={`project__media ${phone ? 'project__media--phone' : ''}`}
        initial={{ clipPath: 'inset(10% 6% 10% 6% round 28px)' }}
        whileInView={{ clipPath: 'inset(0% 0% 0% 0% round 28px)' }}
        viewport={{ once: true, margin: '0px 0px -15% 0px' }}
        transition={{ duration: 1.4, ease: EASE }}
      >
        <motion.div className="project__frame" style={{ y }}>
          <ProductShot
            image={project.image}
            clip={clips[project.slug]}
            domain={project.domain}
            alt={clips[project.slug] ? `${project.title} — screen recording of the live product` : `${project.title} — live product screenshot`}
          />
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
          <span className="project__sector">{project.sector}</span>
        </Reveal>
        <Reveal as="h3" id={`project-${project.slug}`} className="project__title" delay={0.05}>
          {project.title}
        </Reveal>
        <Reveal as="p" className="project__summary" delay={0.1}>
          {project.summary}
        </Reveal>
        <Reveal as="dl" className="project__details" delay={0.15}>
          <div>
            <dt>Problem</dt>
            <dd>{project.problem}</dd>
          </div>
          <div>
            <dt>Solution</dt>
            <dd>{project.solution}</dd>
          </div>
          <div>
            <dt>Stack</dt>
            <dd className="project__stack">
              {project.stack.map((s) => (
                <span key={s} className="tag">{s}</span>
              ))}
            </dd>
          </div>
        </Reveal>
        <Reveal className="project__foot" delay={0.2}>
          <span className="project__status">
            <span className="project__live" aria-hidden="true" />
            {project.status}
          </span>
          <a className="link-arrow" href={project.url} target="_blank" rel="noopener noreferrer">
            Visit {project.domain}
            <svg viewBox="0 0 16 16" width="12" height="12" aria-hidden="true">
              <path d="M3 13 13 3M5 3h8v8" fill="none" stroke="currentColor" strokeWidth="1.6" />
            </svg>
            <span className="visually-hidden"> (opens in a new tab)</span>
          </a>
        </Reveal>
      </div>
    </article>
  )
}

export default function Projects({ label = '07 — Featured Work', id = 'work' }) {
  if (!projects.length) return null
  return (
    <section id={id} className="section projects" aria-labelledby={`${id}-title`}>
      <div className="container">
        <div className="section-head">
          <div className="section-head__title">
            <p className="label">{label}</p>
            <h2 id={`${id}-title`} className="h2">
              <SplitText text="Live products," /> <SplitText text="built in-house." className="serif" delay={0.1} />
            </h2>
          </div>
          <Reveal as="p" className="lead" delay={0.2}>
            Platforms we designed, engineered and operate ourselves — the same product discipline we bring
            to every client engagement.
          </Reveal>
        </div>

        <div className="projects__list">
          {projects.map((p, i) => (
            <Project key={p.slug} project={p} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
