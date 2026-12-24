// Use document navigation for the résumé: native section hashes create history
// entries that must also restore correctly when returning from another route.
export default function Nav({ hashBase = '' }) {
  return (
    <nav className="bp-nav" aria-label="Main navigation">
      <div className="wrap nav-inner">
        <a
          href={`${hashBase}#top`}
          className="brand"
          aria-label="divyang.dev home"
        >
          <span className="brand-mark" aria-hidden="true">
            d.
          </span>
          <span>
            divyang<span className="brand-domain">.dev</span>
          </span>
        </a>
        <div className="bp-navlinks">
          <a href={`${hashBase}#work`}>projects</a>
          <a href={`${hashBase}#experience`}>experience</a>
          <a href={`${hashBase}#skills`}>skills</a>
          <a href={`${hashBase}#contact`}>contact</a>
          <a className="nav-resume" href="/resume">
            resume
          </a>
        </div>
      </div>
    </nav>
  )
}
