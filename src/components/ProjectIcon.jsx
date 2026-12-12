const icons = {
  pramana: (
    <>
      <path
        fill="#322385"
        d="M7 0h2v1h3v1h3v7h-1v2h-1v1h-1v1h-1v1H9v1H7v-1H5v-1H4v-1H3v-1H2V9H1V2h3V1h3z"
      />
      <path
        fill="#8263f8"
        d="M7 1h2v1h3v1h2v6h-1v2h-1v1h-2v1H8v1H7v-1H5v-1H4v-1H3V9H2V3h3V2h2z"
      />
      <path fill="#5140d8" d="M8 2h1v1h4v6h-1v2h-2v1H8z" />
      <path
        fill="white"
        d="M4 7h2v1h1v1h1V8h1V7h1V6h1V5h1v3h-1v1h-1v1H9v1H6v-1H5V9H4z"
      />
    </>
  ),
  tarpan: (
    <>
      <path fill="#843c13" d="M1 3h14v1h1v10H0V4h1z" />
      <path fill="#ffae47" d="M1 4h14v9H1z" />
      <path fill="#ffdf8f" d="M1 4h14v1h-2v1h-2v1H9v1H7V7H5V6H3V5H1z" />
      <path
        fill="#bd551c"
        d="M1 5h2v1h2v1h2v1h2V7h2V6h2V5h2v1h-1v1h-2v1h-2v1H9v1H7V9H6V8H4V7H2V6H1z"
      />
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
