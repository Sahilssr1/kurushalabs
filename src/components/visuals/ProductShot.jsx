import AutoVideo from '../media/AutoVideo'
import Picture from '../media/Picture'
import { clips, shots } from '../../content/media'
import './ProductShot.css'

const SIZES = '(min-width: 1000px) 58vw, 100vw'

/**
 * A live product framed as a minimal browser window: its looping screen
 * recording when one exists, otherwise its screenshot. `still` always uses
 * the screenshot (for places where several shots share the screen); `image`
 * (with `alt`) shows another real screen from the product instead.
 */
export default function ProductShot({ slug, title, domain, still = false, sizes = SIZES, priority = false, image, alt }) {
  const clip = still || image ? null : clips[slug]
  const shot = image ?? shots[slug]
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
        <AutoVideo clip={clip} label={`${title} — screen recording of the live product`} sizes={sizes} />
      ) : (
        <Picture
          image={shot}
          sizes={sizes}
          alt={alt ?? `${title} — live product screenshot`}
          className="shot__img"
          {...(priority ? { loading: 'eager', fetchPriority: 'high' } : {})}
        />
      )}
    </figure>
  )
}
