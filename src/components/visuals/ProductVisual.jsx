import './ProductVisual.css'

/*
 * Hand-built, resolution-independent illustrations — one per product line.
 * Each is pure SVG + CSS (no image requests) and animates on hover of the
 * nearest `.pv-host` ancestor.
 */

function Saas() {
  return (
    <svg viewBox="0 0 400 260" className="pv pv--saas">
      <g className="pv-layer pv-layer--back">
        <rect x="70" y="30" width="280" height="170" rx="10" className="pv-panel pv-panel--dim" />
      </g>
      <g className="pv-layer pv-layer--mid">
        <rect x="45" y="50" width="290" height="180" rx="10" className="pv-panel" />
        <rect x="45" y="50" width="70" height="180" rx="10" className="pv-fill-2" />
        {[78, 98, 118, 138].map((y, i) => (
          <rect key={y} x="58" y={y} width={i === 1 ? 44 : 36} height="7" rx="3.5" className={i === 1 ? 'pv-accent' : 'pv-line'} />
        ))}
        <rect x="132" y="70" width="88" height="54" rx="6" className="pv-fill-2" />
        <rect x="230" y="70" width="88" height="54" rx="6" className="pv-fill-2" />
        <path d="M140 112 L160 100 L176 106 L196 88 L212 92" className="pv-stroke pv-accent-stroke pv-draw" />
        <rect x="240" y="104" width="10" height="12" className="pv-cool" />
        <rect x="256" y="94" width="10" height="22" className="pv-line" />
        <rect x="272" y="84" width="10" height="32" className="pv-accent" />
        <rect x="288" y="98" width="10" height="18" className="pv-line" />
        {[140, 162, 184, 206].map((y) => (
          <g key={y}>
            <rect x="132" y={y} width="186" height="14" rx="4" className="pv-fill-2" />
            <rect x="140" y={y + 4} width="60" height="6" rx="3" className="pv-line" />
            <circle cx="304" cy={y + 7} r="3" className={y === 162 ? 'pv-accent' : 'pv-cool'} />
          </g>
        ))}
      </g>
      <g className="pv-layer pv-layer--front">
        <rect x="262" y="150" width="112" height="70" rx="10" className="pv-panel pv-panel--glass" />
        <text x="276" y="174" className="pv-text">Plan</text>
        <text x="276" y="200" className="pv-text pv-text--big">Pro</text>
        <rect x="330" y="186" width="32" height="18" rx="9" className="pv-accent" />
      </g>
    </svg>
  )
}

function Ai() {
  const nodes = [
    [60, 70], [60, 130], [60, 190],
    [160, 50], [160, 110], [160, 170], [160, 220],
    [260, 80], [260, 140], [260, 200],
    [340, 130],
  ]
  const edges = [
    [0, 3], [0, 4], [1, 4], [1, 5], [2, 5], [2, 6], [0, 5], [1, 3], [2, 4],
    [3, 7], [4, 7], [4, 8], [5, 8], [5, 9], [6, 9], [3, 8], [6, 8],
    [7, 10], [8, 10], [9, 10],
  ]
  return (
    <svg viewBox="0 0 400 260" className="pv pv--ai">
      <g className="pv-layer pv-layer--mid">
        {edges.map(([a, b], i) => (
          <line
            key={i}
            x1={nodes[a][0]} y1={nodes[a][1]} x2={nodes[b][0]} y2={nodes[b][1]}
            className={`pv-edge ${[4, 11, 18].includes(i) ? 'pv-edge--hot' : ''}`}
            style={{ '--i': i }}
          />
        ))}
        {nodes.map(([x, y], i) => (
          <circle
            key={i}
            cx={x} cy={y}
            r={i === 10 ? 11 : 6}
            className={i === 10 ? 'pv-accent pv-node pv-node--out' : i === 4 || i === 8 ? 'pv-cool pv-node' : 'pv-node pv-node--dim'}
            style={{ '--i': i }}
          />
        ))}
      </g>
      <g className="pv-layer pv-layer--front">
        <rect x="236" y="20" width="140" height="34" rx="17" className="pv-panel pv-panel--glass" />
        <circle cx="256" cy="37" r="5" className="pv-accent pv-pulse" />
        <rect x="270" y="33" width="90" height="7" rx="3.5" className="pv-line" />
      </g>
    </svg>
  )
}

function Web() {
  return (
    <svg viewBox="0 0 400 260" className="pv pv--web">
      <g className="pv-layer pv-layer--mid">
        <rect x="40" y="30" width="320" height="200" rx="12" className="pv-panel" />
        <rect x="40" y="30" width="320" height="28" rx="12" className="pv-fill-2" />
        <circle cx="58" cy="44" r="4" className="pv-line" />
        <circle cx="72" cy="44" r="4" className="pv-line" />
        <circle cx="86" cy="44" r="4" className="pv-line" />
        <rect x="120" y="38" width="160" height="12" rx="6" className="pv-panel--dim" />
        <rect x="60" y="78" width="150" height="16" rx="4" className="pv-line pv-line--strong" />
        <rect x="60" y="102" width="110" height="16" rx="4" className="pv-line pv-line--strong" />
        <rect x="60" y="130" width="130" height="6" rx="3" className="pv-line" />
        <rect x="60" y="142" width="100" height="6" rx="3" className="pv-line" />
        <rect x="60" y="164" width="64" height="20" rx="10" className="pv-accent" />
      </g>
      <g className="pv-layer pv-layer--front">
        <rect x="222" y="74" width="120" height="132" rx="10" className="pv-fill-2 pv-tile" />
        <rect x="236" y="88" width="92" height="56" rx="6" className="pv-cool pv-tile-img" />
        <rect x="236" y="154" width="70" height="7" rx="3.5" className="pv-line" />
        <rect x="236" y="168" width="50" height="7" rx="3.5" className="pv-line" />
        <path d="M300 186 l10 0" className="pv-stroke pv-accent-stroke" />
      </g>
      <g className="pv-layer pv-layer--back">
        <text x="60" y="214" className="pv-mono">responsive · accessible</text>
      </g>
    </svg>
  )
}

function Mobile() {
  return (
    <svg viewBox="0 0 400 260" className="pv pv--mobile">
      <g className="pv-layer pv-layer--back">
        <rect x="216" y="34" width="104" height="196" rx="18" className="pv-panel pv-panel--dim" />
        <rect x="230" y="62" width="76" height="76" rx="38" className="pv-fill-2" />
        <path d="M268 62 A38 38 0 0 1 306 100" className="pv-stroke pv-accent-stroke pv-ring" />
        <rect x="236" y="154" width="64" height="7" rx="3.5" className="pv-line" />
        <rect x="244" y="168" width="48" height="7" rx="3.5" className="pv-line" />
      </g>
      <g className="pv-layer pv-layer--front">
        <rect x="90" y="22" width="116" height="218" rx="20" className="pv-panel" />
        <rect x="132" y="30" width="32" height="8" rx="4" className="pv-fill-2" />
        <rect x="102" y="52" width="92" height="64" rx="10" className="pv-accent pv-hero-card" />
        <rect x="112" y="64" width="40" height="7" rx="3.5" className="pv-ink" />
        <rect x="112" y="96" width="60" height="10" rx="5" className="pv-ink" />
        {[128, 156, 184].map((y, i) => (
          <g key={y} className="pv-row" style={{ '--i': i }}>
            <rect x="102" y={y} width="92" height="22" rx="7" className="pv-fill-2" />
            <circle cx="114" cy={y + 11} r="5" className={i === 1 ? 'pv-cool' : 'pv-line'} />
            <rect x="126" y={y + 8} width="44" height="6" rx="3" className="pv-line" />
          </g>
        ))}
        <rect x="128" y="222" width="40" height="4" rx="2" className="pv-line" />
      </g>
      <g className="pv-layer pv-layer--mid">
        <rect x="40" y="150" width="88" height="40" rx="12" className="pv-panel pv-panel--glass pv-notify" />
        <circle cx="58" cy="170" r="7" className="pv-accent" />
        <rect x="72" y="164" width="44" height="5" rx="2.5" className="pv-line pv-notify" />
        <rect x="72" y="173" width="30" height="5" rx="2.5" className="pv-line pv-notify" />
      </g>
    </svg>
  )
}

function Automation() {
  return (
    <svg viewBox="0 0 400 260" className="pv pv--automation">
      <g className="pv-layer pv-layer--mid">
        <path id="flow-a" d="M92 70 C160 70 150 130 210 130 S 270 70 320 70" className="pv-stroke pv-flow" />
        <path d="M92 190 C160 190 150 130 210 130 S 270 190 320 190" className="pv-stroke pv-flow" />
        <circle r="4" className="pv-accent">
          <animateMotion dur="3.2s" repeatCount="indefinite" path="M92 70 C160 70 150 130 210 130 S 270 70 320 70" />
        </circle>
        <circle r="4" className="pv-cool">
          <animateMotion dur="3.2s" begin="1.6s" repeatCount="indefinite" path="M92 190 C160 190 150 130 210 130 S 270 190 320 190" />
        </circle>
      </g>
      <g className="pv-layer pv-layer--front">
        {[
          [40, 52, 'Trigger'],
          [40, 172, 'Schedule'],
          [168, 112, 'Approve'],
          [300, 52, 'Notify'],
          [300, 172, 'Sync'],
        ].map(([x, y, label], i) => (
          <g key={label} className="pv-step" style={{ '--i': i }}>
            <rect x={x} y={y} width="84" height="36" rx="10" className={i === 2 ? 'pv-accent' : 'pv-panel'} />
            <text x={x + 14} y={y + 23} className={`pv-text ${i === 2 ? 'pv-text--ink' : ''}`}>{label}</text>
          </g>
        ))}
      </g>
    </svg>
  )
}

function Custom() {
  const cells = []
  for (let r = 0; r < 4; r++) {
    for (let c = 0; c < 6; c++) {
      const on = (r * 6 + c) % 7 === 3
      const cool = (r * 6 + c) % 5 === 1
      cells.push(
        <rect
          key={`${r}-${c}`}
          x={70 + c * 46}
          y={42 + r * 46}
          width="38"
          height="38"
          rx="8"
          className={`pv-cell ${on ? 'pv-accent' : cool ? 'pv-cool' : 'pv-fill-2'}`}
          style={{ '--i': r + c }}
        />,
      )
    }
  }
  return (
    <svg viewBox="0 0 400 260" className="pv pv--custom">
      <g className="pv-layer pv-layer--mid">{cells}</g>
      <g className="pv-layer pv-layer--front">
        <rect x="200" y="104" width="130" height="80" rx="12" className="pv-panel pv-panel--glass" />
        <text x="214" y="130" className="pv-mono">module.config</text>
        <rect x="214" y="144" width="80" height="6" rx="3" className="pv-line" />
        <rect x="214" y="158" width="56" height="6" rx="3" className="pv-accent" />
      </g>
    </svg>
  )
}

const MAP = { saas: Saas, ai: Ai, web: Web, mobile: Mobile, automation: Automation, custom: Custom }

export default function ProductVisual({ type }) {
  const Visual = MAP[type] ?? Custom
  return (
    <div className="pv-frame" aria-hidden="true">
      <Visual />
    </div>
  )
}
