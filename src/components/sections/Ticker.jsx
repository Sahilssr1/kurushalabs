import { clips, project } from '../../content/media'
import { ticker } from '../../content/site'
import AutoVideo from '../media/AutoVideo'
import './Ticker.css'

const FEATURED = 'influencer-league'

/*
 * A huge scrolling band of what we build, with a product recording pinned in
 * the middle on top of it.
 */
export default function Ticker() {
  const featured = project(FEATURED)
  const words = (
    <>
      {ticker.map((word, i) => (
        <span key={word} className={`ticker__word${i % 2 ? ' ticker__word--serif' : ''}`}>
          {word}
          <span className="ticker__dot" aria-hidden="true" />
        </span>
      ))}
    </>
  )

  return (
    <section className="ticker" aria-label="What we build">
      <p className="visually-hidden">{ticker.join(', ')}</p>
      <div className="ticker__band" aria-hidden="true">
        <div className="marquee">
          <div className="marquee__group">{words}</div>
          <div className="marquee__group">{words}</div>
        </div>
      </div>
      <figure className="ticker__card">
        <div className="ticker__media">
          <AutoVideo clip={clips[FEATURED]} label={`${featured.title} walkthrough`} sizes="(min-width: 900px) 34vw, 80vw" />
        </div>
        <figcaption>
          <span>{featured.title}</span>
          <span>{featured.kind}</span>
        </figcaption>
      </figure>
    </section>
  )
}
