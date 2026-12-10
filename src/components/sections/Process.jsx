import { useLayoutEffect, useRef } from 'react'
import { gsap, ScrollTrigger } from '../../lib/gsap'
import SectionHead from '../ui/SectionHead'
import { process, processIntro } from '../../content/company'
import './Process.css'

/*
 * How we work: six step cards. GSAP ScrollTrigger lights each step as it
 * passes the middle of the screen and draws the line that joins them.
 */
export default function Process({ id = 'process' }) {
  const root = useRef(null)

  useLayoutEffect(() => {
    const el = root.current
    const ctx = gsap.context(() => {
      el.querySelectorAll('.step').forEach((step) => {
        ScrollTrigger.create({ trigger: step, start: 'top 72%', end: 'bottom 28%', toggleClass: 'is-active' })
      })
      gsap.fromTo(
        el.querySelector('.process__line span'),
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: 'none',
          scrollTrigger: { trigger: el.querySelector('.process__list'), start: 'top 70%', end: 'bottom 60%', scrub: 0.6 },
        },
      )
    }, el)
    return () => ctx.revert()
  }, [])

  return (
    <section id={id} ref={root} className="section section--paper process" aria-labelledby={`${id}-title`}>
      <div className="container">
        <SectionHead id={`${id}-title`} label={processIntro.label} title={processIntro.title} lead={processIntro.lead} />

        <div className="process__body">
          <div className="process__line" aria-hidden="true">
            <span />
          </div>
          <ol className="process__list">
            {process.map((p, i) => (
              <li key={p.step} className="step card">
                <span className="step__num" aria-hidden="true">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <h3 className="h3 step__title">
                  <span className="visually-hidden">Step {i + 1}: </span>
                  {p.step}
                </h3>
                <p className="step__text">{p.text}</p>
                <p className="step__gets">
                  <span>You get</span> {p.gets}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
