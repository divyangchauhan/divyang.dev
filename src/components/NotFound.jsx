import Link from 'next/link'
import Nav from './Nav'
import RequestedPath from './RequestedPath'

const destinations = [
  {
    href: '/#work',
    label: 'Projects',
    body: 'Useful software, and the stories behind it.',
  },
  {
    href: '/#skills',
    label: 'Stack',
    body: 'The tools I use to turn ideas into systems.',
  },
  {
    href: '/resume',
    label: 'Résumé',
    body: 'Experience, background, and a downloadable PDF.',
  },
]

export default function NotFound() {
  return (
    <div className="not-found-page">
      <Nav hashBase="/" />

      <main className="not-found-main wrap">
        <div className="not-found-label">
          <span>AN UNEXPECTED DETOUR</span>
          <span>ERROR / 404</span>
        </div>

        <div className="not-found-content">
          <div className="not-found-number" aria-hidden="true">
            404<span>.</span>
          </div>
          <div className="not-found-message">
            <h1>Nothing here. Plenty elsewhere.</h1>
            <p>
              This page may have moved, or the link took a wrong turn.
              There&rsquo;s still good work to explore.
            </p>
            <div className="bp-404-req">
              GET <RequestedPath /> <span>→ 404</span>
            </div>
            <div className="not-found-actions">
              <Link className="not-found-home" href="/">
                <span aria-hidden="true">←</span> Back to the work
              </Link>
              <a href="mailto:divyang@divyang.dev?subject=Broken%20link%20on%20divyang.dev">
                Report a broken link
              </a>
            </div>
          </div>
        </div>

        <nav className="not-found-destinations" aria-label="Suggested pages">
          {destinations.map(({ href, label, body }, index) => (
            <Link key={href} href={href}>
              <span className="not-found-destination-index">0{index + 1}</span>
              <div>
                <span className="not-found-destination-name">{label}</span>
                <p>{body}</p>
              </div>
            </Link>
          ))}
        </nav>
      </main>

      <footer className="not-found-footer wrap">
        <span>Divyang Chauhan · Principal Software Engineer</span>
        <span>India · Working remotely</span>
      </footer>
    </div>
  )
}
