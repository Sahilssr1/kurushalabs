import { Fragment } from 'react'

/**
 * Renders copy written as an array of plain strings (bold sans) and
 * `{ serif: '...' }` entries (the serif accent face), with spaces between.
 */
export default function Mixed({ parts }) {
  return parts.map((part, i) => (
    <Fragment key={i}>
      {i > 0 && ' '}
      {typeof part === 'string' ? part : <span className="serif">{part.serif}</span>}
    </Fragment>
  ))
}
