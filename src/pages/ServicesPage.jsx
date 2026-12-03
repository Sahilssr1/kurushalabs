import { Link } from 'react-router-dom'
import Seo from '../components/ui/Seo'
import PageHeader from '../components/layout/PageHeader'
import ServiceGlyph from '../components/visuals/ServiceGlyph'
import { Reveal } from '../components/ui/Reveal'
import Approach from '../components/sections/Approach'
import CallToAction from '../components/sections/CallToAction'
import { services } from '../content/services'
import './pages.css'

export default function ServicesPage() {
  return (
    <>
      <Seo
        title="Services"
        description="Software engineering, web and mobile development, AI & machine learning, UI/UX design, cloud & DevOps, API integration and business automation."
      />
      <PageHeader
        label="Services"
        title="Engineering services"
        accent="for ambitious teams."
        lead="Strategy, design, engineering and operations under one roof. Engage us for a single discipline or the complete product lifecycle."
      />

      <section className="section" aria-label="Services">
        <div className="container">
          <ol className="svc-list">
            {services.map((s, i) => (
              <Reveal as="li" id={s.slug} key={s.slug} className="svc-row">
                <span className="svc-row__idx">{String(i + 1).padStart(2, '0')}</span>
                <div className="svc-row__head">
                  <span className="svc-row__glyph"><ServiceGlyph slug={s.slug} /></span>
                  <h2 className="svc-row__title">{s.title}</h2>
                </div>
                <div className="svc-row__body">
                  <p className="svc-row__summary">{s.summary}</p>
                  <p>{s.detail}</p>
                  <ul className="svc-row__deliverables" aria-label="Deliverables">
                    {s.deliverables.map((d) => (
                      <li key={d} className="tag">{d}</li>
                    ))}
                  </ul>
                  <Link to={`/contact?topic=${encodeURIComponent(s.title)}`} className="link-arrow">
                    Enquire about this service
                    <svg viewBox="0 0 16 16" width="12" height="12" aria-hidden="true">
                      <path d="M3 13 13 3M5 3h8v8" fill="none" stroke="currentColor" strokeWidth="1.6" />
                    </svg>
                  </Link>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <Approach label="Our approach" />
      <CallToAction label="Let’s talk" />
    </>
  )
}
