import ProductShot from './ProductShot'
import PhoneFrame from '../media/PhoneFrame'
import { screenByKey } from '../../content/gallery'
import { phones, project } from '../../content/media'
import './ServiceExample.css'

/**
 * A real example of a service: a screen (or phone screens) from one of our own
 * live products, captioned with where it comes from. `peek` anchors it to the
 * top of its panel and lets the bottom run off the edge.
 */
export default function ServiceExample({ example, peek = false, sizes = '(min-width: 1000px) 40vw, 90vw' }) {
  const cls = `ex${peek ? ' ex--peek' : ''}`

  if (example.phones) {
    const items = example.phones.map((slug) => ({ slug, title: project(slug).title }))
    return (
      <figure className={`${cls} ex--phones`}>
        <div className="ex__phones">
          {items.map((p) => (
            <div key={p.slug} className="ex__phone">
              <PhoneFrame image={phones[p.slug]} alt={`${p.title} on a phone`} />
            </div>
          ))}
        </div>
        <figcaption className="ex__cap">
          <span aria-hidden="true" />
          {items.map((p) => p.title).join(' & ')} on mobile
        </figcaption>
      </figure>
    )
  }

  const s = screenByKey[example.screen]
  if (!s) return null
  return (
    <figure className={cls}>
      <div className="ex__window">
        <ProductShot slug={s.key} title={s.product} domain={s.domain} image={s.img} alt={`${s.product} — ${s.page}`} sizes={sizes} />
      </div>
      <figcaption className="ex__cap">
        <span aria-hidden="true" />
        {s.product} · {s.page}
      </figcaption>
    </figure>
  )
}
