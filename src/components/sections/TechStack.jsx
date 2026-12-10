import SectionHead from '../ui/SectionHead'
import { Reveal } from '../ui/Reveal'
import { technologies, techIntro } from '../../content/company'
import './TechStack.css'

/*
 * Technology: a slow marquee of the tools (decorative) above the same names,
 * readable, in groups. Black slab.
 */
export default function TechStack() {
  const groups = technologies.reduce((acc, t) => {
    ;(acc[t.group] ||= []).push(t.name)
    return acc
  }, {})

  return (
    <section id="technology" className="section section--ink section--glow tech" aria-labelledby="tech-title">
      <div className="container">
        <SectionHead id="tech-title" label={techIntro.label} title={techIntro.title} lead={techIntro.lead} />
      </div>

      {/* Decorative: the same names are listed, readable, in the groups below */}
      <div className="tech__band" aria-hidden="true">
        <div className="marquee">
          {[0, 1].map((copy) => (
            <ul key={copy} className="marquee__group">
              {technologies.map((t) => (
                <li key={t.name}>
                  {t.name}
                  <span>✦</span>
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>

      <div className="container">
        <dl className="tech__groups">
          {Object.entries(groups).map(([group, names], i) => (
            <Reveal key={group} className="tech__group" delay={i * 0.05}>
              <dt>{group}</dt>
              <dd>
                {names.map((n) => (
                  <span key={n} className="tag">
                    {n}
                  </span>
                ))}
              </dd>
            </Reveal>
          ))}
        </dl>
      </div>
    </section>
  )
}
