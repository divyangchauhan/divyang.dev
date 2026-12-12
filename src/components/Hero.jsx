export default function Hero() {
  return (
    <header id="top" className="hero">
      <div className="wrap">
        <div className="status">Currently at NST Cyber</div>
        <h1>
          Divyang Chauhan<span aria-hidden="true">.</span>
        </h1>
        <div className="role">
          Principal Software Engineer{' '}
          <span>
            <b>· </b>Backend &amp; Applied AI
          </span>
        </div>
        <p>
          I build production backends, AI agents, and evaluation systems,
          drawing on my experience in security and cloud infrastructure.
        </p>
        <div className="actions">
          <a
            className="action primary"
            href="#work"
            aria-label="View the work →"
          >
            View the work <span aria-hidden="true">↓</span>
          </a>
          <a className="action" href="mailto:divyang@divyang.dev">
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.7"
              aria-hidden="true"
            >
              <rect x="2" y="4.5" width="20" height="15" rx="2.5" />
              <path d="m3 6 9 7 9-7" />
            </svg>
            Email me
          </a>
        </div>
      </div>
    </header>
  )
}
