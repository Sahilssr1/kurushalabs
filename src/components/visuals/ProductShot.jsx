import ilAvif800 from '../../assets/products/influencer-league-800.avif'
import ilAvif1600 from '../../assets/products/influencer-league-1600.avif'
import ilWebp800 from '../../assets/products/influencer-league-800.webp'
import ilWebp1600 from '../../assets/products/influencer-league-1600.webp'
import mdAvif800 from '../../assets/products/mangadrifter-800.avif'
import mdAvif1600 from '../../assets/products/mangadrifter-1600.avif'
import mdWebp800 from '../../assets/products/mangadrifter-800.webp'
import mdWebp1600 from '../../assets/products/mangadrifter-1600.webp'
import arAvif800 from '../../assets/products/airesumecv-800.avif'
import arAvif1600 from '../../assets/products/airesumecv-1600.avif'
import arWebp800 from '../../assets/products/airesumecv-800.webp'
import arWebp1600 from '../../assets/products/airesumecv-1600.webp'
import AutoVideo from '../media/AutoVideo'
import './ProductShot.css'

// Real screenshots of the live products (from kurusalabs.in), as AVIF + WebP.
const SHOTS = {
  'influencer-league': { avif: [ilAvif800, ilAvif1600], webp: [ilWebp800, ilWebp1600], w: 1600, h: 786 },
  mangadrifter: { avif: [mdAvif800, mdAvif1600], webp: [mdWebp800, mdWebp1600], w: 1600, h: 757 },
  airesumecv: { avif: [arAvif800, arAvif1600], webp: [arWebp800, arWebp1600], w: 1600, h: 749 },
}

const set = ([a, b]) => `${a} 800w, ${b} 1600w`

/**
 * A product framed as a minimal browser window: a looping screen recording
 * when one exists, otherwise the screenshot.
 */
export default function ProductShot({ image, clip, domain, alt, sizes = '(min-width: 1000px) 58vw, 100vw' }) {
  const shot = SHOTS[image]
  if (!shot && !clip) return null
  return (
    <figure className="shot">
      <div className="shot__bar" aria-hidden="true">
        <span className="shot__dots"><i /><i /><i /></span>
        <span className="shot__url">
          <svg viewBox="0 0 16 16" width="10" height="10"><path d="M4.5 7V5a3.5 3.5 0 0 1 7 0v2M3.5 7h9v6.5h-9z" fill="none" stroke="currentColor" strokeWidth="1.4" /></svg>
          {domain}
        </span>
      </div>
      {clip ? (
        <AutoVideo clip={clip} label={alt} sizes={sizes} />
      ) : (
        <picture>
          <source type="image/avif" srcSet={set(shot.avif)} sizes={sizes} />
          <img
            className="shot__img"
            src={shot.webp[0]}
            srcSet={set(shot.webp)}
            sizes={sizes}
            width={shot.w}
            height={shot.h}
            alt={alt}
            loading="lazy"
            decoding="async"
          />
        </picture>
      )}
    </figure>
  )
}
