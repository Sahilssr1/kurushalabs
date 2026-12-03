import { company } from '../../content/site'
import logo96avif from '../../assets/brand/logo-96.avif'
import logo96webp from '../../assets/brand/logo-96.webp'
import logo192avif from '../../assets/brand/logo-192.avif'
import logo192webp from '../../assets/brand/logo-192.webp'
import logo384avif from '../../assets/brand/logo-384.avif'
import logo384webp from '../../assets/brand/logo-384.webp'

/**
 * The official Kurusha Labs logo (the violet "K" from kurusalabs.in),
 * shown on its original light tile. `size` is the rendered size in px;
 * the browser picks the best resolution and format (AVIF → WebP).
 */
export function LogoMark({ size = 34, className = '', eager = false }) {
  const sizes = `${size}px`
  return (
    <picture className={`logo-mark ${className}`} style={{ '--logo-size': `${size}px` }}>
      <source type="image/avif" srcSet={`${logo96avif} 96w, ${logo192avif} 192w, ${logo384avif} 384w`} sizes={sizes} />
      <img
        src={logo96webp}
        srcSet={`${logo96webp} 96w, ${logo192webp} 192w, ${logo384webp} 384w`}
        sizes={sizes}
        width={size}
        height={size}
        alt=""
        decoding="async"
        loading={eager ? 'eager' : 'lazy'}
      />
    </picture>
  )
}

export default function Logo() {
  return (
    <span className="logo">
      <LogoMark eager />
      <span className="logo__word">
        {company.shortName}
        <span className="logo__labs">Labs</span>
      </span>
    </span>
  )
}
