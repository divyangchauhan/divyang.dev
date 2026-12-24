import Link from 'next/link'
import Nav from './Nav'
import RequestedPath from './RequestedPath'

const destinations = [
  {
    href: '/#work',
    label: 'Projects',
    body: 'Case studies on security and local AI.',
  },
  {
    href: '/#skills',
    label: 'Skills',
    body: 'The tools I use to build and run software.',
  },
  {
    href: '/resume',
    label: 'Résumé',
    body: 'My work history and a PDF to download.',
  },
]

export default function NotFound() {
  return (
    <div className="not-found-page">
      <Nav hashBase="/" />
      <main className="not-found-main wrap">
        <div className="not-found-content">
          <div className="not-found-message">
            <div className="bp-404-req">
              GET <RequestedPath /> <span>→ 404</span>
            </div>
            <h1>Page not found</h1>
            <p>Check the address or try one of the links below.</p>
            <div className="not-found-actions">
              <Link className="button primary" href="/">
                <span aria-hidden="true">←</span> Back home
              </Link>
              <a
                className="not-found-report"
                href="mailto:divyang@divyang.dev?subject=Broken%20link%20on%20divyang.dev"
              >
                Report a broken link
              </a>
            </div>
          </div>
          <div className="not-found-number" aria-hidden="true">
            404
          </div>
        </div>

        <nav className="not-found-destinations" aria-label="Suggested pages">
          {destinations.map(({ href, label, body }) => (
            <Link key={href} href={href}>
              <span className="not-found-destination-name">
                {label} <span aria-hidden="true">→</span>
              </span>
              <span>{body}</span>
            </Link>
          ))}
        </nav>
      </main>

      <footer className="not-found-footer wrap">
        <span>Divyang Chauhan</span>
        <span>Principal Software Engineer</span>
      </footer>
    </div>
  )
}
