import SectionHead from '../ui/SectionHead'
import CountUp from '../ui/CountUp'
import { Reveal } from '../ui/Reveal'
import { facts } from '../../content/site'
import './Facts.css'

/*
 * At a glance: a violet band of real, checkable facts about the studio —
 * the live products, the services, the reply time and the founding year.
 */
export default function Facts() {
  return (
    <section className="section section--brand grain facts" aria-labelledby="facts-title">
      <div className="container">
        <SectionHead id="facts-title" label={facts.label} title={facts.title} lead={facts.lead} />
        <dl className="facts__list">
          {facts.items.map((f, i) => (
            <Reveal key={f.label} className="facts__item" delay={i * 0.08}>
              <dt className="facts__label">{f.label}</dt>
              <dd className="facts__value">
                {f.plain ? f.value : <CountUp value={f.value} />}
                {f.suffix && <span className="facts__suffix">{f.suffix}</span>}
              </dd>
            </Reveal>
          ))}
        </dl>
      </div>
    </section>
  )
}
