import Nav from '../../components/Nav'
import Contact from '../../components/Contact'

export default function BlogLayout({ children }) {
  return (
    <div id="top">
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <Nav hashBase="/" currentPage="blog" />
      <main id="main-content" tabIndex={-1}>
        {children}
      </main>
      <Contact />
    </div>
  )
}
