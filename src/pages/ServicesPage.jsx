import { Link } from 'react-router-dom'
import Seo from '../components/ui/Seo'
import PageHeader from '../components/layout/PageHeader'
import ServiceGlyph from '../components/visuals/ServiceGlyph'
import { Reveal } from '../components/ui/Reveal'
import Button from '../components/ui/Button'
import Statement from '../components/sections/Statement'
import Approach from '../components/sections/Approach'
import Split from '../components/sections/Split'
import { services, servicesPage as copy } from '../content/services'
import { split } from '../content/site'
import './pages.css'

export default function ServicesPage() {
  return (
    <>
      <Seo
        title="Services"
        description="Software engineering, web and mobile development, AI & machine learning, UI/UX design, cloud & DevOps, API integration and business automation."
      />
      <PageHeader tall label={copy.label} title={copy.title} accent={copy.accent} lead={copy.lead}>
        <nav className="jump" aria-label="Services">
          {services.map((s) => (
            <Link key={s.slug} to={`/services#${s.slug}`} className="jump__link">
              {s.title}
            </Link>
          ))}
        </nav>
      </PageHeader>

      <section className="section" aria-label="Services">
        <div className="container">
          <ol className="svc-list">
            {services.map((s, i) => (
              <Reveal as="li" id={s.slug} key={s.slug} className="svc-row">
                <span className="svc-row__idx">{String(i + 1).padStart(2, '0')}</span>
                <div className="svc-row__head">
                  <h2 className="svc-row__title">{s.title}</h2>
                  <span className="svc-row__glyph" aria-hidden="true">
                    <ServiceGlyph slug={s.slug} />
                  </span>
                </div>
                <div className="svc-row__body">
                  <p className="svc-row__summary">{s.summary}</p>
                  <p>{s.detail}</p>
                  <ul className="svc-row__deliverables" aria-label="Deliverables">
                    {s.deliverables.map((d) => (
                      <li key={d}>{d}</li>
                    ))}
                  </ul>
                  <Button to={`/contact?topic=${encodeURIComponent(s.title)}`} variant="ghost" className="btn--small">
                    Enquire about this service
                  </Button>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <Statement parts={copy.statement} label="How we work" />

      <Approach />

      <Split items={split.filter((s) => s.to !== '/services')} />
    </>
  )
}
