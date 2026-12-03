import { company } from '../../content/site'

/** Kurusha Labs mark: a stem and two offset planes — layers of a product stack. */
export function LogoMark({ size = 28 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" aria-hidden="true" focusable="false">
      <rect x="4" y="4" width="5" height="24" rx="1.2" fill="currentColor" />
      <path d="M12 16 24.5 4H29L16.5 16Z" fill="currentColor" />
      <path d="M12 16 24.5 28H29L16.5 16Z" fill="currentColor" opacity="0.55" />
      <circle cx="26.5" cy="16" r="2.4" fill="var(--accent)" />
    </svg>
  )
}

export default function Logo() {
  return (
    <span className="logo">
      <LogoMark />
      <span className="logo__word">
        {company.shortName}
        <span className="logo__labs">Labs</span>
      </span>
    </span>
  )
}
