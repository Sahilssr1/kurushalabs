import './PhoneFrame.css'

/** A real mobile screenshot inside a minimal phone bezel. */
export default function PhoneFrame({ image, alt, sizes = '(min-width: 1000px) 12vw, 28vw', className = '' }) {
  return (
    <figure className={`phone ${className}`}>
      <span className="phone__island" aria-hidden="true" />
      <picture>
        <source type="image/avif" srcSet={image.avif} sizes={sizes} />
        <img
          className="phone__screen"
          src={image.src}
          srcSet={image.webp}
          sizes={sizes}
          width={image.w}
          height={image.h}
          alt={alt}
          loading="lazy"
          decoding="async"
        />
      </picture>
    </figure>
  )
}
