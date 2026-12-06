/** The long right arrow used by large text links. Decorative; sized in em by CSS. */
export default function ArrowRight({ className = '' }) {
  return (
    <svg className={className} viewBox="0 0 32 32" aria-hidden="true" focusable="false">
      <path d="M2 16h27M18 5l11 11-11 11" fill="none" stroke="currentColor" strokeWidth="2" />
    </svg>
  )
}
