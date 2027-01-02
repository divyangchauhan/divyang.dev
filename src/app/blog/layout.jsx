import Nav from '../../components/Nav'
import Contact from '../../components/Contact'

export default function BlogLayout({ children }) {
  return (
    <div id="top" className="post-page">
      <Nav hashBase="/" inBlog />
      <main id="main">{children}</main>
      <Contact />
    </div>
  )
}
