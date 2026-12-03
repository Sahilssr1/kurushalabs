import Picture from './Picture'
import './PhoneFrame.css'

/** A real mobile screenshot inside a minimal phone bezel. */
export default function PhoneFrame({ image, alt }) {
  return (
    <figure className="phone">
      <span className="phone__island" aria-hidden="true" />
      <Picture image={image} sizes="(min-width: 1000px) 12vw, 28vw" alt={alt} className="phone__screen" />
    </figure>
  )
}
