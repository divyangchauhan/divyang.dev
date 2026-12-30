const icons = {
  pramana: (
    <>
      <path
        fill="#194491"
        d="M4 0h5v1h2v2h1v6h-1v1h1v1h1v1h1v1h1v1h1v2h-3v-1h-1v-1h-1v-1h-1v-1H9v-1H3v-1H1V8H0V4h1V2h1V1h2z"
      />
      <path fill="#73afff" d="M4 2h4v1h2v5H8v1H4V8H2V4h2z" />
      <path fill="white" d="M4 3h3v1H5v2H3V4h1z" />
    </>
  ),
  atlas: (
    <>
      <path
        fill="#194491"
        d="M1 1h5v5H1zM10 1h5v5h-5zM5 10h6v5H5zM3 6h2v2h6V6h2v4H9v2H7v-2H3z"
      />
      <path fill="#73afff" d="M2 2h3v3H2zM11 2h3v3h-3zM6 11h4v3H6z" />
    </>
  ),
  diffvouch: (
    <>
      <path fill="#322385" d="M0 1h16v14H0z" />
      <path fill="#eee9ff" d="M1 4h14v10H1z" />
      <path fill="#ad2d4e" d="M2 5h5v2H2z" />
      <path fill="#047063" d="M10 7h2v2h2v2h-2v2h-2v-2H8V9h2z" />
      <path fill="#ab98ff" d="M2 2h1v1H2zM4 2h1v1H4z" />
    </>
  ),
  tarpan: (
    <>
      <path fill="#194491" d="M0 4h3V0h8v1h1v1h1v2h3v11H0z" />
      <path fill="#fff" d="M4 1h6v2h2v5h-2v1H6V8H4z" />
      <path fill="#4577ce" d="M5 4h6v1H5zM5 6h4v1H5z" />
      <path fill="#74afff" d="M1 6h1v1h1v1h2v1h1v1h4V9h1V8h2V7h1V6h1v8H1z" />
      <path
        fill="#cce4ff"
        d="M1 13h1v-1h2v-1h1v-1h1v2H4v1H2v1H1zM10 10h1v1h1v1h2v1h1v1h-2v-1h-2v-1h-1z"
      />
    </>
  ),
  tigress: (
    <>
      <path
        fill="#075554"
        d="M5 0h6v1h2v1h1v1h1v2h1v6h-1v2h-1v1h-1v1h-2v1H5v-1H3v-1H2v-1H1v-2H0V5h1V3h1V2h1V1h2z"
      />
      <path
        fill="#56dec3"
        d="M5 2h6v1h2v2h1v6h-1v2h-2v1H5v-1H3v-2H2V5h1V3h2z"
      />
      <path fill="#128075" d="M7 2h2v5h5v2H9v5H7V9H2V7h5z" />
      <path
        fill="#075554"
        d="M7 6h2V5h1V4h1V3h1V2h2v2h-1v1h-1v1h-1v1h-1v2H7z"
      />
      <path fill="white" d="M4 4h2v2H4zM10 10h2v2h-2zM7 7h2v2H7z" />
    </>
  ),
  jobsieve: (
    <>
      <path fill="#322385" d="M5 1h6v3h4v11H1V4h4z" />
      <path fill="#8263f8" d="M2 5h12v9H2zM6 2h4v2H6z" />
      <path fill="white" d="M2 8h12v1H2zM7 7h2v4H7z" />
    </>
  ),
  assure: (
    <>
      <path
        fill="#095a5c"
        d="M7 0h2v1h3v1h3v7h-1v2h-1v1h-1v1h-1v1H9v1H7v-1H5v-1H4v-1H3v-1H2V9H1V2h3V1h3z"
      />
      <path
        fill="#48d6bc"
        d="M7 2h2v1h4v6h-1v2h-2v1H9v1H7v-1H5v-1H4V9H3V3h4z"
      />
      <path
        fill="white"
        d="M4 7h2v1h1v1h1V8h1V7h1V6h1V5h1v3h-1v1h-1v1H9v1H6v-1H5V9H4z"
      />
    </>
  ),
  'cooperative-ledger': (
    <>
      <path
        fill="#322385"
        d="M2 0h12v16H2zM0 3h3v2H0zM0 7h3v2H0zM0 11h3v2H0z"
      />
      <path fill="#9177ff" d="M3 1h10v14H3z" />
      <path
        fill="white"
        d="M5 3h7v2H5zM5 7h2v2H5zM8 7h4v2H8zM5 10h2v2H5zM8 10h4v2H8z"
      />
      <path fill="#322385" d="M3 3h1v2H3zM3 7h1v2H3zM3 11h1v2H3z" />
    </>
  ),
  shruti: (
    <>
      <path
        fill="#095a5c"
        d="M6 0h4v1h1v8h-1v1H6V9H5V1h1zM2 6h2v4h2v1h4v-1h2V6h2v5h-2v1H9v2h3v1H4v-1h3v-2H4v-1H2z"
      />
      <path fill="#48d6bc" d="M6 1h4v8H6z" />
    </>
  ),
  mushak: (
    <>
      <path
        fill="#194491"
        d="M3 0h2v2h2v2h2v2h2v2h2v2H9v2h2v3H8v-2H7v-2H6v1H5v1H3z"
      />
      <path fill="#73afff" d="M4 2h1v1h2v2h2v2h2v2H8v2H7V9H6v1H5v1H4z" />
    </>
  ),
}
export default function ProjectIcon({ id }) {
  return (
    <svg
      width="32"
      height="32"
      viewBox="0 0 16 16"
      shapeRendering="crispEdges"
      aria-hidden="true"
    >
      {icons[id]}
    </svg>
  )
}
