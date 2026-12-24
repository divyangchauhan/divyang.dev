import styles from './LayeredSystemArtwork.module.css'

const layers = ['CLIENT', 'API', 'SERVICES', 'DATA', 'INFRA'].map(
  (label, index) => ({ label, index, y: 62 + index * 54 }),
)

function diamond(y, rx = 99, ry = 39) {
  return `M141 ${y - ry} ${141 + rx} ${y} 141 ${y + ry} ${141 - rx} ${y}Z`
}

export default function LayeredSystemArtwork() {
  return (
    <div className="system-art">
      <div className="art-topline" aria-hidden="true">
        <span>THINK IN SYSTEMS.</span>
        <span>05 / LAYERS</span>
      </div>
      <svg
        viewBox="0 0 400 340"
        className={styles.diagram}
        role="img"
        aria-labelledby="platform-diagram-title"
      >
        <title id="platform-diagram-title">
          Five-layer platform architecture. Client, API, Services, Data, and
          Infrastructure, from top to bottom.
        </title>
        <path
          d="M141 23V317M42 62V278M240 62V278"
          fill="none"
          stroke="currentColor"
          opacity="0.22"
          strokeWidth="1"
          strokeDasharray="2 5"
        />
        {[...layers].reverse().map(({ label, index, y }) => {
          const opacity = 1 - index * 0.125

          return (
            <g
              key={label}
              className={styles.layer}
              style={{ '--lift': `${(index - 2) * 4}px` }}
            >
              <path
                d={diamond(y)}
                className={styles.plane}
                strokeWidth="1.3"
                strokeOpacity={opacity}
              />
              {index === 4 ? (
                [-0.45, 0, 0.45].map((shift) => (
                  <path
                    key={shift}
                    d={`M${141 - 99 / 2 + (shift * 99) / 2} ${y - 39 / 2 - (shift * 39) / 2}l99 39`}
                    fill="none"
                    stroke="currentColor"
                    opacity="0.18"
                    strokeWidth="1"
                  />
                ))
              ) : (
                <path
                  d={diamond(y, 99 * 0.54, 39 * 0.54)}
                  fill="none"
                  stroke="currentColor"
                  opacity="0.38"
                  strokeWidth="1"
                />
              )}
              {index === 0 ? (
                <>
                  <path d={diamond(y, 22, 10.5)} fill="currentColor" />
                  <circle cx="141" cy={y - 39} r="2.8" fill="currentColor" />
                </>
              ) : (
                <g fill="currentColor" opacity={opacity}>
                  <circle cx="42" cy={y} r="2.1" />
                  <circle cx="240" cy={y} r="2.1" />
                </g>
              )}
              <path
                d={`M249 ${y}h17`}
                fill="none"
                stroke="currentColor"
                opacity="0.3"
                strokeWidth="1"
              />
              <text x="275" y={y + 3.5} className={styles.label}>
                {label}
              </text>
            </g>
          )
        })}
      </svg>
      <div className="art-bottomline" aria-hidden="true">
        <span>BUILD FOR PEOPLE.</span>
        <span className={styles.note}>FROM THE GROUND UP</span>
      </div>
    </div>
  )
}
