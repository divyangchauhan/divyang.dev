import { Arrow, GitHubIcon, LinkedInIcon, MailIcon } from './Icons'
import styles from './Intersection.module.css'

function Intersection() {
  return (
    <div
      className={styles.figure}
      role="img"
      aria-label="A continuous three-loop knot connecting security, AI and software engineering"
    >
      <div className={styles.knot} />
      <svg
        className={styles.labels}
        viewBox="0 0 660 540"
        fill="none"
        aria-hidden="true"
      >
        <path
          className={styles.marks}
          d="M25 40h14m-7-7v14m579-7h14m-7-7v14M25 500h14m-7-7v14m579-7h14m-7-7v14"
        />
        <g className={styles.leaders}>
          <path d="M42 112H149L218 181" />
          <path d="M607 141H559L489 211" />
          <path d="M602 465H450L386 401" />
        </g>
        <g className={styles.pins}>
          <circle cx="218" cy="181" r="5.5" />
          <circle cx="489" cy="211" r="5.5" />
          <circle cx="386" cy="401" r="5.5" />
        </g>
        <text x="42" y="101">
          Security
        </text>
        <text x="607" y="130" textAnchor="end">
          AI
        </text>
        <text x="602" y="454" textAnchor="end">
          Engineering
        </text>
      </svg>
    </div>
  )
}

export default function Hero() {
  return (
    <header id="top" className="hero">
      <div className="wrap hero-inner">
        <div className="hero-copy">
          <div className="eyebrow hero-eyebrow">
            <span className="status-dot" />
            Principal Software Engineer
          </div>
          <h1>
            Divyang
            <br />
            Chauhan<span aria-hidden="true">.</span>
          </h1>
          <p>
            I work at the intersection of <strong>security</strong>,{' '}
            <strong>AI</strong>, and <strong>software engineering</strong>.
          </p>
          <div className="actions">
            <a className="button primary" href="#work">
              View work <Arrow direction="down" />
            </a>
            <a className="button" href="mailto:divyang@divyang.dev">
              <MailIcon />
              Get in touch
            </a>
            <div className="profile-links">
              <a
                className="icon-button"
                aria-label="GitHub"
                href="https://github.com/divyangchauhan"
              >
                <GitHubIcon />
              </a>
              <a
                className="icon-button"
                aria-label="LinkedIn"
                href="https://linkedin.com/in/divyangchauhan"
              >
                <LinkedInIcon />
              </a>
            </div>
          </div>
        </div>
        <Intersection />
      </div>
    </header>
  )
}
