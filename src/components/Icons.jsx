export function Arrow({ direction = 'out' }) {
  return (
    <svg
      className={`arrow arrow-${direction}`}
      width="1em"
      height="1em"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M4 12h16m-7-7 7 7-7 7" />
    </svg>
  )
}

export function MailIcon() {
  return (
    <svg
      width="19"
      height="19"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="2.25" y="4.5" width="19.5" height="15" rx="2.5" />
      <path d="m3 6 9 7 9-7" />
    </svg>
  )
}

export function GitHubIcon() {
  return (
    <svg
      width="22"
      height="22"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M12 .5C5.64.5.5 5.77.5 12.27c0 5.2 3.29 9.61 7.86 11.17.58.1.79-.25.79-.56v-2.19c-3.2.71-3.88-1.4-3.88-1.4-.52-1.36-1.28-1.72-1.28-1.72-1.04-.73.08-.72.08-.72 1.16.08 1.77 1.21 1.77 1.21 1.02 1.8 2.7 1.28 3.36.98.1-.76.4-1.28.73-1.58-2.56-.3-5.25-1.31-5.25-5.82 0-1.28.45-2.33 1.19-3.16-.12-.3-.51-1.5.12-3.12 0 0 .97-.32 3.17 1.2A10.77 10.77 0 0 1 12 6.16c.98 0 1.96.14 2.88.4 2.2-1.52 3.16-1.2 3.16-1.2.63 1.62.24 2.82.12 3.12a4.6 4.6 0 0 1 1.19 3.16c0 4.52-2.7 5.52-5.26 5.81.41.37.78 1.08.78 2.18v3.25c0 .31.2.67.79.56 4.57-1.56 7.84-5.97 7.84-11.17C23.5 5.77 18.35.5 12 .5Z" />
    </svg>
  )
}

export function LinkedInIcon() {
  return (
    <svg
      width="21"
      height="21"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path
        fillRule="evenodd"
        d="M3 .75h18A2.25 2.25 0 0 1 23.25 3v18A2.25 2.25 0 0 1 21 23.25H3A2.25 2.25 0 0 1 .75 21V3A2.25 2.25 0 0 1 3 .75Zm1.2 8.7h3.27v10.42H4.2zm1.63-5.19a1.89 1.89 0 1 0 0 3.78 1.89 1.89 0 0 0 0-3.78zm3.76 5.19h3.1v1.42h.05a3.47 3.47 0 0 1 3.12-1.68c3.32 0 3.94 2.13 3.94 4.93v5.75h-3.24v-5.1c0-1.21-.02-2.8-1.68-2.8-1.69 0-2 1.34-2 2.73v5.17H9.59V9.45Z"
      />
    </svg>
  )
}
