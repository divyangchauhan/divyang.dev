const icons = {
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
      <path fill="#322385" d="M2 1h12v14H2z" />
      <path fill="#8263f8" d="M3 2h10v12H3z" />
      <path fill="white" d="M5 4h6v1H5zM5 7h6v1H5zM5 10h6v1H5z" />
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
      width="36"
      height="36"
      viewBox="0 0 16 16"
      shapeRendering="crispEdges"
      aria-hidden="true"
    >
      {icons[id]}
    </svg>
  )
}
