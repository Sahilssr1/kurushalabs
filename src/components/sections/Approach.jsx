import { useLayoutEffect, useRef } from 'react'
import { gsap, ScrollTrigger } from '../../lib/gsap'
import { SplitText } from '../ui/Reveal'
import { process } from '../../content/company'
import './Approach.css'

export default function Approach({ label = '04 — Our Approach' }) {
  const root = useRef(null)
  const track = useRef(null)

  useLayoutEffect(() => {
    const mm = gsap.matchMedia()

    mm.add('(min-width: 1000px) and (prefers-reduced-motion: no-preference)', () => {
      const el = track.current
      const distance = () => el.scrollWidth - el.parentElement.clientWidth

      const tween = gsap.to(el, {
        x: () => -distance(),
        ease: 'none',
        scrollTrigger: {
          trigger: root.current.querySelector('.approach__pin'),
          start: 'top top',
          end: () => `+=${distance()}`,
          pin: true,
          scrub: 0.8,
          invalidateOnRefresh: true,
          anticipatePin: 1,
        },
      })

      gsap.fromTo(
        root.current.querySelector('.approach__progress span'),
        { scaleX: 0 },
        { scaleX: 1, ease: 'none', scrollTrigger: { trigger: el, containerAnimation: tween, start: 'left left', end: 'right right', scrub: true } },
      )

      el.querySelectorAll('.step').forEach((step) => {
        ScrollTrigger.create({
          trigger: step,
          containerAnimation: tween,
          start: 'left 70%',
          end: 'right 20%',
          toggleClass: 'is-active',
        })
      })
    })

    // Vertical layout: light each step as it passes the middle of the screen.
    mm.add('(max-width: 999px), (prefers-reduced-motion: reduce)', () => {
      root.current.querySelectorAll('.step').forEach((step) => {
        ScrollTrigger.create({ trigger: step, start: 'top 65%', end: 'bottom 35%', toggleClass: 'is-active' })
      })
    })

    return () => mm.revert()
  }, [])

  return (
    <section id="approach" ref={root} className="approach" aria-labelledby="approach-title">
      <div className="approach__pin">
        <div className="container approach__head">
          <div>
            <p className="label">{label}</p>
            <h2 id="approach-title" className="h2 approach__title">
              <SplitText text="From First Idea to" />{' '}
              <SplitText text="Scalable Product." className="serif" delay={0.15} />
            </h2>
          </div>
          <div className="approach__progress" aria-hidden="true">
            <span />
          </div>
        </div>

        <div className="approach__viewport">
          <ol ref={track} className="approach__track">
            {process.map((p, i) => (
              <li key={p.step} className="step">
                <div className="step__rail" aria-hidden="true">
                  <span className="step__node" />
                </div>
                <span className="step__num" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
                <h3 className="step__title">
                  <span className="visually-hidden">Step {i + 1}: </span>
                  {p.step}
                </h3>
                <p className="step__text">{p.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
