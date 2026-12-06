/* Minimal line glyphs drawn for each service — no icon library needed. */
const PATHS = {
  'software-engineering': 'M9 8 3 16l6 8M23 8l6 8-6 8M19 5l-6 22',
  'web-development': 'M3 7h26v18H3zM3 12h26M7 9.5h.01M10 9.5h.01M8 17h9M8 21h6',
  'mobile-development': 'M10 3h12v26H10zM14 25h4M13 7h6',
  'ai-ml': 'M16 3v5M16 24v5M3 16h5M24 16h5M7 7l3.5 3.5M21.5 21.5 25 25M25 7l-3.5 3.5M10.5 21.5 7 25M16 11a5 5 0 1 0 0 10 5 5 0 0 0 0-10z',
  'ui-ux': 'M4 28 14 18M14 18l4-11 7 7-11 4zM18 7l3-3 7 7-3 3',
  'cloud-devops': 'M9 23a6 6 0 0 1-.8-11.95A8 8 0 0 1 23.6 10 6.5 6.5 0 0 1 23 23zM12 18l3 3 5-6',
  'api-integration': 'M4 10h8v12H4zM20 10h8v12h-8zM12 14h8M12 18h8',
  'business-automation': 'M16 4a12 12 0 1 1-11.3 8M4 4v8h8M16 10v6l4 3',
}

export default function ServiceGlyph({ slug, strokeWidth = 1.5 }) {
  return (
    <svg viewBox="0 0 32 32" width="32" height="32" aria-hidden="true" focusable="false">
      <path
        d={PATHS[slug] ?? PATHS['software-engineering']}
        fill="none"
        stroke="currentColor"
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}
