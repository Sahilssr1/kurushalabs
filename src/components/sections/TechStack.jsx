import { SplitText, Reveal } from '../ui/Reveal'
import { technologies } from '../../content/company'
import './TechStack.css'

function Row({ items, reverse }) {
  // Content is duplicated for a seamless loop; the copy is hidden from AT.
  return (
    <div className={`marquee ${reverse ? 'marquee--reverse' : ''}`}>
      {[0, 1].map((copy) => (
        <ul key={copy} className="marquee__group" aria-hidden={copy === 1 || undefined}>
          {items.map((t) => (
            <li key={t.name} className="marquee__item">
              <span className="marquee__name">{t.name}</span>
              <span className="marquee__star" aria-hidden="true">☆</span>
            </li>
          ))}
        </ul>
      ))}
    </div>
  )
}

export default function TechStack() {
  const half = Math.ceil(technologies.length / 2)
  const groups = technologies.reduce((acc, t) => {
    ;(acc[t.group] ||= []).push(t.name)
    return acc
  }, {})

  return (
    <section id="technology" className="section tech" aria-labelledby="tech-title">
      <div className="container">
        <div className="section-head">
          <div className="section-head__title">
            <p className="label">Technology stack</p>
            <h2 id="tech-title" className="h2">
              <SplitText text="Proven tools," /> <SplitText text="chosen deliberately." className="script" delay={0.1} />
            </h2>
          </div>
          <Reveal as="p" className="lead" delay={0.2}>
            We pick technology for longevity, hiring and fit — then use it deeply.
          </Reveal>
        </div>
      </div>

      {/* Decorative: the same names are listed, readable, in the groups below */}
      <div className="tech__marquees" aria-hidden="true">
        <Row items={technologies.slice(0, half)} />
        <Row items={technologies.slice(half)} reverse />
      </div>

      <div className="container">
        <dl className="tech__groups">
          {Object.entries(groups).map(([group, names], i) => (
            <Reveal key={group} className="tech__group" delay={i * 0.05}>
              <dt>{group}</dt>
              <dd>
                {names.map((n) => (
                  <span key={n}>{n}</span>
                ))}
              </dd>
            </Reveal>
          ))}
        </dl>
      </div>
    </section>
  )
}
