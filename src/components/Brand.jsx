import { mark } from '../brand'

export default function Brand() {
  return (
    <span className="brand">
      <svg
        width="36"
        height="34"
        viewBox="0 0 38 34"
        fill="currentColor"
        aria-hidden="true"
      >
        <path d={mark} />
      </svg>
      <span>
        divyang<span className="domain">.dev</span>
      </span>
    </span>
  )
}
