import SectionHead from '../ui/SectionHead'
import { Reveal } from '../ui/Reveal'
import { testimonials } from '../../content/site'
import './Testimonials.css'

/* Real client quotes only. Renders nothing until `testimonials.items` has entries. */
export default function Testimonials() {
  if (!testimonials.items.length) return null

  return (
    <section id="testimonials" className="section section--paper testimonials" aria-labelledby="testimonials-title">
      <div className="container">
        <SectionHead id="testimonials-title" label={testimonials.label} title={testimonials.title} />
        <ul className="testimonials__list">
          {testimonials.items.map((t, i) => (
            <Reveal as="li" key={t.name} delay={(i % 3) * 0.08}>
              <figure className="quote card">
                <blockquote>
                  <p>“{t.quote}”</p>
                </blockquote>
                <figcaption>
                  <strong>{t.name}</strong>
                  <span>{[t.role, t.company].filter(Boolean).join(', ')}</span>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  )
}
