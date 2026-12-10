import SectionHead from '../ui/SectionHead'
import Button from '../ui/Button'
import Tilt from '../ui/Tilt'
import { Reveal } from '../ui/Reveal'
import { LogoMark } from '../ui/Logo'
import { audiences } from '../../content/site'
import './Audiences.css'

/*
 * Who we work with: two doors, one for founders and young entrepreneurs, one
 * for established businesses, each with what they get and its own call to
 * action. Black slab with soft violet light.
 */
export default function Audiences() {
  return (
    <section className="section section--ink section--glow audiences" aria-labelledby="audiences-title">
      <div className="container">
        <SectionHead id="audiences-title" label={audiences.label} title={audiences.title} lead={audiences.lead} />

        <div className="audiences__grid">
          {audiences.items.map((a, i) => (
            <Reveal key={a.title} delay={i * 0.1} className="audiences__item">
              <Tilt className={`aud-card card aud-card--${i + 1}`} max={3}>
                <span className="aud-card__mark" aria-hidden="true">
                  <LogoMark mono />
                </span>
                <p className="eyebrow">{a.kicker}</p>
                <h3 className="aud-card__title display">{a.title}</h3>
                <p className="aud-card__text">{a.text}</p>
                <ul className="ticks aud-card__points">
                  {a.points.map((p) => (
                    <li key={p}>{p}</li>
                  ))}
                </ul>
                <Button
                  to={`/contact?topic=${encodeURIComponent(a.cta.topic)}`}
                  variant={i === 0 ? 'brand' : 'primary'}
                  className="aud-card__cta"
                >
                  {a.cta.label}
                </Button>
              </Tilt>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
