import { useId, useState } from 'react'
import SectionHead from '../ui/SectionHead'
import Button from '../ui/Button'
import { Reveal } from '../ui/Reveal'
import { faq } from '../../content/site'
import './Faq.css'

/*
 * FAQ: plain-language answers to what owners ask before hiring a studio.
 * An accessible accordion — each question is a button that shows its answer.
 */
export default function Faq() {
  const [open, setOpen] = useState(0)
  const base = useId()

  return (
    <section id="faq" className="section faq" aria-labelledby="faq-title">
      <div className="container faq__grid">
        <div className="faq__head">
          <SectionHead id="faq-title" label={faq.label} title={faq.title} lead={faq.lead}>
            <Button to="/contact" variant="ghost">
              Ask us anything
            </Button>
          </SectionHead>
        </div>

        <Reveal as="ul" className="faq__list">
          {faq.items.map((item, i) => {
            const isOpen = open === i
            const q = `${base}-q${i}`
            const a = `${base}-a${i}`
            return (
              <li key={item.q} className={`faq__item${isOpen ? ' is-open' : ''}`}>
                <h3>
                  <button
                    type="button"
                    id={q}
                    className="faq__q"
                    aria-expanded={isOpen}
                    aria-controls={a}
                    onClick={() => setOpen(isOpen ? -1 : i)}
                  >
                    <span>{item.q}</span>
                    <span className="faq__icon" aria-hidden="true" />
                  </button>
                </h3>
                <div id={a} role="region" aria-labelledby={q} className="faq__a">
                  <div>
                    <p>{item.a}</p>
                  </div>
                </div>
              </li>
            )
          })}
        </Reveal>
      </div>
    </section>
  )
}
