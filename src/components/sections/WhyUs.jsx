import SectionHead from '../ui/SectionHead'
import { Reveal } from '../ui/Reveal'
import { principles, principlesIntro } from '../../content/company'
import './WhyUs.css'

/* Line icons for the principles — no icon library needed. */
const ICONS = {
  target: 'M16 4a12 12 0 1 0 12 12M16 10a6 6 0 1 0 6 6M16 16l9-9M21 7h4v4',
  layers: 'M16 4 3 11l13 7 13-7zM3 16l13 7 13-7M3 21l13 7 13-7',
  growth: 'M4 24l8-8 5 5 11-11M20 10h8v8',
  user: 'M16 15a5 5 0 1 0 0-10 5 5 0 0 0 0 10zM6 27c1.5-5 5.4-8 10-8s8.5 3 10 8',
  shield: 'M16 3 5 7v8c0 7 4.6 11.5 11 14 6.4-2.5 11-7 11-14V7zM11 16l3.5 3.5L21 13',
  link: 'M13 19l6-6M10.5 13.5 7 17a5 5 0 0 0 7 7l3.5-3.5M21.5 18.5 25 15a5 5 0 0 0-7-7l-3.5 3.5',
}

/* Why Kurusa Labs: six principles as calm cards with line icons. */
export default function WhyUs() {
  return (
    <section id="why" className="section why" aria-labelledby="why-title">
      <div className="container">
        <SectionHead id="why-title" label={principlesIntro.label} title={principlesIntro.title} lead={principlesIntro.lead} />
        <ul className="why__list">
          {principles.map((p, i) => (
            <Reveal as="li" key={p.title} className="why__item" delay={(i % 3) * 0.07}>
              <span className="why__icon" aria-hidden="true">
                <svg viewBox="0 0 32 32" width="28" height="28">
                  <path d={ICONS[p.icon]} fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
              <h3 className="h3">{p.title}</h3>
              <p>{p.text}</p>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  )
}
