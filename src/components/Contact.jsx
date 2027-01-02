import Envelope from './Envelope'

const links = [
  {
    label: 'GitHub',
    href: 'https://github.com/divyangchauhan',
  },
  {
    label: 'LinkedIn',
    href: 'https://linkedin.com/in/divyangchauhan',
  },
  {
    label: 'Twitter / X',
    href: 'https://x.com/divyangjchauhan',
  },
]

export default function Contact() {
  return (
    <footer id="contact">
      <div className="wrap">
        <div className="contact-inner">
          <div>
            <h2>Get in touch</h2>
            <p>
              Based in India and working remotely. Email is the fastest way to
              reach me.
            </p>
            <a className="action primary" href="mailto:divyang@divyang.dev">
              <Envelope /> divyang@divyang.dev
            </a>
          </div>
          <div className="social">
            <a href="/resume">
              Résumé <span aria-hidden="true">→</span>
            </a>
            {links.map((link) => (
              <a key={link.label} href={link.href}>
                {link.label} <span aria-hidden="true">↗</span>
              </a>
            ))}
          </div>
        </div>
        <div className="footer-line">
          © 2026 Divyang Chauhan{' '}
          <a href="#top">
            Back to top <span aria-hidden="true">↑</span>
          </a>
        </div>
      </div>
    </footer>
  )
}
