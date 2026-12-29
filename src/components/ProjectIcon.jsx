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
      <path fill="#322385" d="M1 2h14v12H1z" />
      <path fill="#8263f8" d="M2 3h12v10H2z" />
      <path fill="white" d="M3 7h4v2H3zM10 5h2v2h2v2h-2v2h-2V9H8V7h2z" />
    </>
  ),
  tarpan: (
    <>
      <path fill="#194491" d="M2 1h9v2h2v2h1v10H2z" />
      <path fill="#73afff" d="M3 2h7v4h3v8H3z" />
      <path fill="white" d="M5 7h6v1H5zM5 10h6v1H5z" />
    </>
  ),
  tigress: (
    <>
      <path fill="#095a5c" d="M2 2h4v2h4V2h4v11h-2v2H4v-2H2z" />
      <path fill="#48d6bc" d="M3 5h10v7h-2v2H5v-2H3z" />
      <path fill="#095a5c" d="M4 7h2v2H4zM10 7h2v2h-2zM7 10h2v2H7z" />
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
