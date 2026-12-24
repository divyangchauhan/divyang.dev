import LayeredSystemArtwork from './LayeredSystemArtwork'

export default function Hero() {
  return (
    <header id="top" className="hero wrap">
      <div className="hero-grid">
        <div className="hero-copy">
          <div className="eyebrow hero-eyebrow">
            <span className="status-dot" />
            Principal Software Engineer
          </div>
          <h1>
            Divyang
            <br />
            Chauhan
            <span className="name-period" aria-hidden="true">
              .
            </span>
          </h1>
          <p className="hero-statement">
            Complex systems.
            <br />
            <span>Simple, useful software.</span>
          </p>
          <p className="hero-description">
            I build backend systems, cloud infrastructure, and everyday tools.
            Thoughtfully engineered, from the first idea to the last detail.
          </p>
          <div className="actions">
            <a className="action primary" href="#work">
              View the work <span aria-hidden="true">↓</span>
            </a>
            <a className="text-link" href="mailto:divyang@divyang.dev">
              Let&apos;s talk
            </a>
          </div>
        </div>
        <LayeredSystemArtwork />
      </div>
      <div className="hero-footnote">
        <span>
          <span className="location-mark" aria-hidden="true">
            ◎
          </span>{' '}
          Based in India. Building everywhere.
        </span>
        <span>
          Currently at <strong>NST Cyber</strong>
        </span>
      </div>
    </header>
  )
}
