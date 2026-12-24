const waveHeights = [
  12, 22, 15, 34, 50, 29, 72, 44, 88, 60, 102, 74, 120, 91, 64, 106, 81, 48, 94,
  62, 116, 76, 52, 86, 58, 38, 68, 42, 26, 48, 28, 16, 22,
]

export default function ProjectVisual({ id }) {
  if (id === 'shruti') {
    return (
      <div className="project-visual visual-shruti" aria-hidden="true">
        <span className="visual-caption">YOUR VOICE. YOUR DEVICE.</span>
        <div className="waveform">
          {waveHeights.map((height, index) => (
            <i key={index} style={{ height, '--bar-index': index }} />
          ))}
        </div>
        <div className="voice-pill">
          <span className="voice-dot" />A little clearer. A lot more you.
          <span>↵</span>
        </div>
        <span className="visual-footnote">
          <span className="tiny-dot" /> LOCAL INFERENCE
        </span>
      </div>
    )
  }
  if (id === 'mushak') {
    return (
      <div className="project-visual visual-mushak" aria-hidden="true">
        <span className="visual-caption">LESS SOFTWARE. MORE MOUSE.</span>
        <div className="mouse-composition">
          <div className="mouse-stat">
            <strong>
              1.5<span>MB</span>
            </strong>
            <span>
              SMALL FOOTPRINT.
              <br />
              FULL CONTROL.
            </span>
          </div>
          <svg
            viewBox="0 0 180 220"
            className="mouse-drawing"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
          >
            <path d="M89 13C49 13 28 46 25 89l-6 62c-3 38 25 56 67 56 45 0 70-22 68-59l-6-62c-4-44-21-73-59-73Z" />
            <path d="M89 13v75M26 93c39 14 82 14 123-2M50 99c-6 37-8 64-6 96" />
            <rect x="82" y="45" width="14" height="31" rx="7" />
            <path d="M86 52h6m-6 5h6m-6 5h6m-6 5h6M29 118l-3 31m10-30-3 30" />
            <path d="M110 140h53m-49-4-4 4 4 4" strokeDasharray="3 4" />
            <circle cx="167" cy="140" r="3" fill="currentColor" stroke="none" />
          </svg>
        </div>
        <span className="visual-footnote">RUST × HID++</span>
      </div>
    )
  }
  if (id === 'cooperative-ledger') {
    return (
      <div className="project-visual visual-ledger" aria-hidden="true">
        <span className="visual-caption">GOOD RECORDS. NO CLOUD REQUIRED.</span>
        <div className="ledger-paper">
          <div className="ledger-paper-heading">
            <span>Cooperative Ledger</span>
          </div>
          <div className="ledger-columns">
            <span>MEMBERS</span>
            <span>SAVINGS</span>
            <span>SHARES</span>
          </div>
          {[0, 1, 2].map((row) => (
            <div className="ledger-row" key={row}>
              <span />
              <span />
              <span />
            </div>
          ))}
          <div className="ledger-total">
            <span>Everything accounted for.</span>
            <span>✓</span>
          </div>
        </div>
        <span className="offline-stamp">
          100%
          <br />
          <span>OFFLINE</span>
        </span>
        <span className="visual-footnote">MADE FOR A REAL COMMUNITY</span>
      </div>
    )
  }
  return (
    <div className="project-visual visual-assure" aria-hidden="true">
      <span className="visual-caption">COMPLEXITY, UNDER CONTROL.</span>
      <div className="security-diagram">
        <svg
          viewBox="0 0 360 170"
          fill="none"
          stroke="currentColor"
          strokeWidth="1"
        >
          <path d="M180 55v35M60 90h240M60 90v30m120-30v30m120-30v30" />
          <rect x="142" y="8" width="76" height="47" rx="3" />
          <path d="m180 19 10 4v9c0 7-10 13-10 13s-10-6-10-13v-9l10-4Z" />
          <path d="m176 31 3 3 6-7" />
          {[22, 142, 262].map((x) => (
            <g key={x}>
              <rect x={x} y="120" width="76" height="40" rx="3" />
              <path d={`M${x + 14} 134h26m-26 9h45`} />
            </g>
          ))}
          <circle cx="180" cy="90" r="4" fill="currentColor" />
        </svg>
      </div>
      <span className="visual-footnote">ONE PLATFORM. MANY TENANTS.</span>
    </div>
  )
}
