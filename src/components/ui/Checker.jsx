/*
 * The small stepped block of squares used as a corner mark on slabs.
 * Violet by default, cream on violet slabs; decorative.
 */
const CELLS = [
  [0, 0], [2, 0], [4, 0],
  [1, 1], [3, 1],
]

export default function Checker({ className = '' }) {
  return (
    <svg className={`checker ${className}`} viewBox="0 0 5 2" aria-hidden="true" focusable="false">
      {CELLS.map(([x, y]) => (
        <rect key={`${x}-${y}`} x={x} y={y} width="1" height="1" fill="currentColor" />
      ))}
    </svg>
  )
}
