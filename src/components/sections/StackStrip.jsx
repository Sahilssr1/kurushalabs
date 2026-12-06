import { technologies } from '../../content/company'
import './StackStrip.css'

/* The technologies we build with, as a slow marquee of names. */
export default function StackStrip() {
  const names = technologies.map((t) => t.name)
  return (
    <section className="section strip" aria-labelledby="strip-title">
      <h2 id="strip-title" className="label strip__label">Built with</h2>
      <p className="visually-hidden">{names.join(', ')}</p>
      <div className="strip__track" aria-hidden="true">
        {[0, 1].map((copy) => (
          <ul key={copy} className="strip__group">
            {names.map((n) => (
              <li key={n}>{n}</li>
            ))}
          </ul>
        ))}
      </div>
    </section>
  )
}
