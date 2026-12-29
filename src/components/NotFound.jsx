import Link from 'next/link'
import Nav from './Nav'
import RequestedPath from './RequestedPath'

const destinations = [
  ['Projects', '/#work'],
  ['Skills', '/#skills'],
  ['Résumé', '/resume'],
]

export default function NotFound() {
  return (
    <div className="missing-page">
      <Nav hashBase="/" />
      <main id="main" className="wrap">
        <div className="missing-content">
          <div className="error-code">404</div>
          <h1>Page not found</h1>
          <p>Check the address or try one of the links below.</p>
          <div className="bp-404-req">
            GET <RequestedPath /> <span>→ 404</span>
          </div>
          <div className="actions">
            <Link href="/" className="action primary">
              ← Back home
            </Link>
            <a
              className="action"
              href="mailto:divyang@divyang.dev?subject=Broken%20link%20on%20divyang.dev"
            >
              Report a broken link
            </a>
          </div>
          <nav aria-label="Suggested pages">
            {destinations.map(([label, href]) => (
              <Link key={href} href={href}>
                {label} <span aria-hidden="true">→</span>
              </Link>
            ))}
          </nav>
        </div>
      </main>
    </div>
  )
}
