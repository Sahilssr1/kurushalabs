import { Link } from 'react-router-dom'
import Seo from '../components/ui/Seo'
import PageHeader from '../components/layout/PageHeader'
import ServiceExample from '../components/visuals/ServiceExample'
import Button from '../components/ui/Button'
import { Reveal } from '../components/ui/Reveal'
import Process from '../components/sections/Process'
import Faq from '../components/sections/Faq'
import { services, servicesPage as copy } from '../content/services'
import './pages.css'

export default function ServicesPage() {
  return (
    <>
      <Seo
        title="Services"
        description="Website development, mobile apps, web applications, UI/UX design, custom software, AI solutions, digital marketing and cloud support — explained in plain language."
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

      <section className="section svc-details" aria-label="Our services">
        <div className="container">
          <ol className="svc-details__list">
            {services.map((s, i) => (
              <li key={s.slug} id={s.slug} className={`svc-detail${i % 2 ? ' svc-detail--flip' : ''}`}>
                <Reveal className="svc-detail__art section--ink section--keep ex-host">
                  <ServiceExample example={s.example} sizes="(min-width: 1000px) 42vw, 90vw" />
                </Reveal>
                <div className="svc-detail__info">
                  <Reveal as="p" className="svc-detail__num">
                    {String(i + 1).padStart(2, '0')} <span>/ {String(services.length).padStart(2, '0')}</span>
                  </Reveal>
                  <Reveal as="h2" className="display svc-detail__title" delay={0.05}>
                    {s.title}
                  </Reveal>
                  <Reveal as="p" className="lead" delay={0.1}>
                    {s.summary}
                  </Reveal>
                  <Reveal className="svc-detail__block" delay={0.15}>
                    <h3 className="svc-detail__sub">How it helps your business</h3>
                    <ul className="ticks">
                      {s.benefits.map((b) => (
                        <li key={b}>{b}</li>
                      ))}
                    </ul>
                  </Reveal>
                  <Reveal className="svc-detail__block" delay={0.2}>
                    <h3 className="svc-detail__sub">What you get</h3>
                    <ul className="svc-detail__tags">
                      {s.deliverables.map((d) => (
                        <li key={d} className="tag">
                          {d}
                        </li>
                      ))}
                    </ul>
                  </Reveal>
                  <Reveal className="svc-detail__foot" delay={0.25}>
                    <p className="svc-detail__ideal">
                      <strong>Ideal for</strong> {s.idealFor}
                    </p>
                    <Button to={`/contact?topic=${encodeURIComponent(s.title)}`} className="btn--small">
                      Talk to us about this
                    </Button>
                  </Reveal>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <Process />
      <Faq />
    </>
  )
}
