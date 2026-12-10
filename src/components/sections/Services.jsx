import { Link } from 'react-router-dom'
import ServiceExample from '../visuals/ServiceExample'
import SectionHead from '../ui/SectionHead'
import Tilt from '../ui/Tilt'
import { Reveal } from '../ui/Reveal'
import { services, servicesIntro } from '../../content/services'
import './Services.css'

/*
 * What we do: every service as a card with a real screen from one of our own
 * products, a plain-language promise and a link to its details. The first two
 * are wide; the rest sit three to a row. Hovering a card tilts it.
 */
export default function Services() {
  return (
    <section className="section services" aria-labelledby="services-title">
      <div className="container">
        <SectionHead id="services-title" label={servicesIntro.label} title={servicesIntro.title} lead={servicesIntro.lead} />

        <ul className="services__grid">
          {services.map((s, i) => (
            <Reveal as="li" key={s.slug} className="services__item" delay={(i % 3) * 0.06}>
              <Tilt className="svc-card card">
                <Link to={`/services#${s.slug}`} className="svc-card__link">
                  <div className="svc-card__art" aria-hidden="true">
                    <ServiceExample example={s.example} peek sizes="(min-width: 1000px) 34vw, (min-width: 640px) 45vw, 90vw" />
                  </div>
                  <div className="svc-card__body">
                    <span className="svc-card__num" aria-hidden="true">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <h3 className="h3 svc-card__title">{s.title}</h3>
                    <p className="svc-card__text">{s.short}</p>
                    <span className="svc-card__more" aria-hidden="true">
                      Learn more
                      <svg viewBox="0 0 16 16" width="14" height="14">
                        <path d="M2 8h11M9 4l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.6" />
                      </svg>
                    </span>
                  </div>
                </Link>
              </Tilt>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  )
}
