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
          <div>
            <span className="eyebrow">04 / SAY HELLO</span>
            <h2>
              Good things start
              <br />
              with a conversation<span>.</span>
            </h2>
            <p>
              Have an interesting problem, an idea, or just something to share?
              I&apos;d like to hear it.
            </p>
            <a className="contact-email" href="mailto:divyang@divyang.dev">
              divyang@divyang.dev
            </a>
          </div>
          <div className="contact-aside">
            <p>
              Based in India.
              <br />
              Always curious.
            </p>
            <div className="social">
              <a href="/resume">Résumé</a>
              {links.map((link) => (
                <a key={link.label} href={link.href}>
                  {link.label} <span aria-hidden="true">↗</span>
                </a>
              ))}
            </div>
          </div>
        </div>
        <div className="footer-line">
          <span>© 2026 Divyang Chauhan</span>
          <span className="footer-note">
            Made with care. Built with intent.
          </span>
          <a href="#top">
            Back to top <span aria-hidden="true">↑</span>
          </a>
        </div>
      </div>
    </footer>
  )
}
