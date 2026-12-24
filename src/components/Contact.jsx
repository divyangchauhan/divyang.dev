import { Arrow } from './Icons'

const links = [
  { label: 'GitHub', href: 'https://github.com/divyangchauhan' },
  { label: 'LinkedIn', href: 'https://linkedin.com/in/divyangchauhan' },
  { label: 'Twitter / X', href: 'https://x.com/divyangjchauhan' },
]

export default function Contact() {
  return (
    <footer id="contact">
      <div className="wrap">
        <div className="contact-inner">
          <h2 className="eyebrow">Get in touch</h2>
          <a className="contact-email" href="mailto:divyang@divyang.dev">
            divyang@divyang.dev <Arrow />
          </a>
          <div className="social">
            {links.map((link) => (
              <a className="text-link" key={link.label} href={link.href}>
                {link.label} <Arrow />
              </a>
            ))}
            <a className="text-link" href="/resume">
              Résumé <Arrow />
            </a>
          </div>
        </div>
        <div className="footer-line">
          <span>© 2026 Divyang Chauhan</span>
          <span>Vadodara, India</span>
          <a className="text-link" href="#top">
            Back to top <Arrow direction="up" />
          </a>
        </div>
      </div>
    </footer>
  )
}
