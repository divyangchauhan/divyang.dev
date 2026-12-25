function Shield() {
  return (
    <>
      <defs>
        <linearGradient id="shield" x1="0" y1="0" x2="1" y2="1">
          <stop stopColor="#dbe7ff" />
          <stop offset="1" stopColor="#557fff" />
        </linearGradient>
        <pattern
          id="field"
          width="23"
          height="23"
          patternUnits="userSpaceOnUse"
        >
          <circle cx="1" cy="1" r=".85" fill="#91afff" opacity=".4" />
        </pattern>
      </defs>
      <rect width="580" height="232" fill="url(#field)" />
      <g stroke="url(#shield)" fill="none">
        {Array.from({ length: 20 }, (_, i) => (
          <path
            key={i}
            d="M290 35c23 19 53 24 72 26v44c0 44-29 72-72 92-43-20-72-48-72-92V61c19-2 49-7 72-26Z"
            transform={`translate(290 116) scale(${1 + i * 0.156}) translate(-290 -116)`}
            strokeOpacity={(0.78 / (i + 1) ** 0.66).toFixed(4)}
          />
        ))}
      </g>
      <g stroke="url(#shield)">
        <path
          fill="#123fce"
          d="M290 35c23 19 53 24 72 26v44c0 44-29 72-72 92-43-20-72-48-72-92V61c19-2 49-7 72-26Z"
        />
        <path
          fill="#0929a6"
          d="M290 50c17 14 45 20 59 22v32q0 50-59 79-59-29-59-79V72c14-2 42-8 59-22Z"
        />
        <path fill="#2448ed" d="M290 50c17 14 45 20 59 22v32q0 50-59 79Z" />
      </g>
      <path
        stroke="white"
        strokeWidth="7"
        strokeLinecap="round"
        strokeLinejoin="round"
        d="m266 114 16 16 33-34"
      />
      {[
        [143, 96],
        [408, 52],
        [121, 168],
        [496, 110],
        [384, 162],
      ].map(([x, y]) => (
        <g key={x} fill="white">
          <circle cx={x} cy={y} r="8" opacity=".15" />
          <circle cx={x} cy={y} r="3.2" />
        </g>
      ))}
    </>
  )
}

function Sound() {
  return (
    <>
      <defs>
        <linearGradient id="wave" x1="0" x2="1" y1="0" y2="0">
          <stop stopColor="#68abff" />
          <stop offset=".33" stopColor="#2355ff" />
          <stop offset=".65" stopColor="#663aff" />
          <stop offset="1" stopColor="#ac7bff" />
        </linearGradient>
      </defs>
      <g stroke="url(#wave)" strokeWidth="1">
        {Array.from({ length: 45 }, (_, i) => {
          const k = i / 44
          return (
            <path
              key={i}
              strokeOpacity={0.55}
              d={`M-10 ${128 - 24 * k} C95 ${155 - 128 * k} 132 ${26 + 189 * k} 214 ${143 - 26 * k} S300 ${-45 + 291 * k} 379 ${118 + 12 * k} 489 ${15 + 178 * k} 590 ${134 - 25 * k}`}
            />
          )
        })}
      </g>
      <g stroke="url(#wave)" strokeWidth="5" strokeLinecap="round">
        <path
          d={Array.from({ length: 61 }, (_, i) => {
            const a = i - 30
            const h =
              2 +
              Math.exp(-((a * a) / 185)) *
                (16 +
                  55 *
                    Math.abs(Math.sin(i * 0.72)) *
                    Math.abs(Math.sin(i * 0.38)))
            // Keep the SVG identical across engines that round exp and sin differently.
            return `M${290 + 8 * a} ${(116 - h).toFixed(2)}v${(2 * h).toFixed(2)}`
          }).join(' ')}
        />
      </g>
    </>
  )
}

function Mouse() {
  return (
    <g stroke="currentColor">
      {Array.from({ length: 10 }, (_, i) => (
        <ellipse
          key={i}
          cx="290"
          cy="116"
          rx={116 + i * 24}
          ry={65 + i * 14}
          transform="rotate(-25 290 116)"
          opacity={0.4 - i * 0.035}
        />
      ))}
      <g transform="rotate(23 290 116)">
        <rect
          x="235"
          y="34"
          width="110"
          height="164"
          rx="55"
          fill="#101c2c"
          strokeWidth="2"
        />
        <path d="M235 112q55 15 110 0m-55-78v85m-52 2v14m104-55v12" />
        <rect
          x="283"
          y="59"
          width="14"
          height="33"
          rx="7"
          fill="currentColor"
        />
        <path
          stroke="#101c2c"
          strokeWidth="1.4"
          d="M285 67h10m-10 5h10m-10 5h10m-10 5h10"
        />
        <rect x="227" y="98" width="4" height="22" rx="2" />
        <rect x="227" y="126" width="4" height="15" rx="2" />
      </g>
    </g>
  )
}

function Ledger() {
  return (
    <>
      <defs>
        <pattern
          id="squares"
          width="26"
          height="26"
          patternUnits="userSpaceOnUse"
        >
          <path d="M0 26V0h26" stroke="currentColor" opacity=".24" />
        </pattern>
      </defs>
      <rect width="580" height="232" fill="url(#squares)" />
      <g
        stroke="currentColor"
        strokeWidth="1.5"
        transform="translate(290 83) scale(1 .52) rotate(45)"
      >
        {[5, 4, 3, 2, 1, 0].map((i) => (
          <rect
            x={-90 + i * 18}
            y={-90 + i * 18}
            key={i}
            width="180"
            height="180"
            rx="8"
            fill="#e2f4ec"
          />
        ))}
        <path d="M-90-48H90M-90-20H90M-90 8H90M-90 36H90M-90 64H90M-25-48V90M37-48V90" />
        <rect
          x="-83"
          y="-83"
          width="166"
          height="28"
          rx="3"
          fill="currentColor"
        />
        <path d="M-72-69h38m88 0h15" stroke="white" strokeWidth="4" />
        <path
          d="M45 42h37v16H45zM-18-14h47V2h-47z"
          fill="currentColor"
          opacity=".45"
        />
      </g>
    </>
  )
}

const illustrations = {
  assure: Shield,
  shruti: Sound,
  mushak: Mouse,
  'cooperative-ledger': Ledger,
}

export default function ProjectVisual({ id }) {
  const Illustration = illustrations[id]
  return (
    <div className={`project-visual visual-${id}`} aria-hidden="true">
      <svg
        viewBox="0 0 580 232"
        fill="none"
        preserveAspectRatio="xMidYMid slice"
      >
        <Illustration />
      </svg>
    </div>
  )
}
