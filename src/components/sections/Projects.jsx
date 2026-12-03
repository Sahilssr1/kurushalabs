import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import ProductVisual from '../visuals/ProductVisual'
import { SplitText, Reveal } from '../ui/Reveal'
import { EASE } from '../../lib/motion'
import { projects } from '../../content/company'
import './Projects.css'

function Project({ project, index }) {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], ['8%', '-8%'])
  const scale = useTransform(scrollYProgress, [0, 0.5], [1.08, 1])

  return (
    <article ref={ref} className={`project ${index % 2 ? 'project--flip' : ''}`} aria-labelledby={`project-${project.slug}`}>
      <motion.div
        className="project__media pv-host"
        initial={{ clipPath: 'inset(12% 8% 12% 8% round 28px)' }}
        whileInView={{ clipPath: 'inset(0% 0% 0% 0% round 28px)' }}
        viewport={{ once: true, margin: '0px 0px -15% 0px' }}
        transition={{ duration: 1.4, ease: EASE }}
      >
        <motion.div className="project__visual" style={{ y, scale }}>
          <ProductVisual type={project.visual} />
        </motion.div>
        {project.placeholder && <span className="project__status">Case study in preparation</span>}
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
            <dt>Scope</dt>
            <dd>{project.scope.join(' · ')}</dd>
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
      </div>
    </article>
  )
}

export default function Projects() {
  if (!projects.length) return null
  return (
    <section id="work" className="section projects" aria-labelledby="work-title">
      <div className="container">
        <div className="section-head">
          <div className="section-head__title">
            <p className="label">07 — Featured Work</p>
            <h2 id="work-title" className="h2">
              <SplitText text="Selected" /> <SplitText text="engagements." className="serif" delay={0.1} />
            </h2>
          </div>
          <Reveal as="p" className="lead" delay={0.2}>
            The kinds of products we build — full case studies with outcomes are being prepared for
            publication.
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
