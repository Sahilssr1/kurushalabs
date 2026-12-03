import { useLayoutEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { gsap } from '../../lib/gsap'
import { SplitText, Reveal } from '../ui/Reveal'
import { usePrefersReducedMotion } from '../../hooks/useMedia'
import { products } from '../../content/products'
import { services } from '../../content/services'
import { projects } from '../../content/company'
import './Intro.css'

const STATEMENT =
  'Kurusha Labs is a technology company that builds its own digital products, engineers custom software for ambitious teams, and delivers technology solutions designed to scale — from the first prototype to platforms used every day.'

const PILLARS = [
  { k: 'Build', t: 'Our own digital products — Influencer League, MangaDrifter and AiResumeCV, built and run in-house.' },
  { k: 'Develop', t: 'Custom software, web and mobile applications engineered for your business.' },
  { k: 'Deliver', t: 'Cloud, integration and transformation work that keeps technology moving forward.' },
]

export default function Intro() {
  const ref = useRef(null)
  const reduced = usePrefersReducedMotion()

  useLayoutEffect(() => {
    if (reduced) return undefined
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.intro__word',
        { opacity: 0.16 },
        {
          opacity: 1,
          stagger: 0.08,
          ease: 'none',
          scrollTrigger: {
            trigger: '.intro__statement',
            start: 'top 80%',
            end: 'bottom 45%',
            scrub: 0.6,
          },
        },
      )
    }, ref)
    return () => ctx.revert()
  }, [reduced])

  return (
    <section id="intro" ref={ref} className="section section--paper intro" aria-labelledby="intro-title">
      <div className="container">
        <div className="intro__top">
          <p className="label">01 — Company</p>
          <h2 id="intro-title" className="intro__title">
            <SplitText text="Technology That" />
            <br />
            <SplitText text="Moves Businesses" delay={0.1} />{' '}
            <SplitText text="Forward." className="serif" delay={0.2} />
          </h2>
        </div>

        <div className="intro__body">
          <div className="intro__aside">
            <Reveal className="intro__split">
              <Link to="/products#live" className="intro__split-item">
                <span className="intro__split-num">{String(projects.length).padStart(2, '0')}</span>
                <span>Live products</span>
              </Link>
              <span className="intro__split-plus" aria-hidden="true">+</span>
              <Link to="/products" className="intro__split-item">
                <span className="intro__split-num">{String(products.length).padStart(2, '0')}</span>
                <span>Product lines</span>
              </Link>
              <span className="intro__split-plus" aria-hidden="true">+</span>
              <Link to="/services" className="intro__split-item">
                <span className="intro__split-num">{String(services.length).padStart(2, '0')}</span>
                <span>Service disciplines</span>
              </Link>
            </Reveal>
          </div>

          <p className="intro__statement">
            {STATEMENT.split(' ').map((w, i) => (
              <span key={i} className="intro__word">
                {w}{' '}
              </span>
            ))}
          </p>
        </div>

        <ol className="intro__pillars">
          {PILLARS.map((p, i) => (
            <Reveal as="li" key={p.k} delay={i * 0.08} className="intro__pillar">
              <span className="intro__pillar-idx">0{i + 1}</span>
              <h3>{p.k}</h3>
              <p>{p.t}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  )
}
