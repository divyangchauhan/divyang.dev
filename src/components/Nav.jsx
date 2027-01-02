export default function Nav({ hashBase = '', inBlog = false }) {
  return (
    <nav className="bp-nav" aria-label="Main">
      <a className="skip" href="#main">
        Skip to content
      </a>
      <div className="wrap nav-inner">
        <a href={`${hashBase}#top`} className="brand">
          <svg
            width="38"
            height="32"
            viewBox="0 0 19 16"
            aria-hidden="true"
            shapeRendering="crispEdges"
          >
            <path
              fill="#749fff"
              d="M7 14V11H9V8H11V5H13V3H15V6H16V8H17V11H19V14Z"
            />
            <path
              fill="#2f3ad1"
              d="M0 14V11H2V8H4V5H6V2H8V0H10V3H11V6H13V9H14V12H16V14Z"
            />
            <path fill="white" d="M5 8V6H7V4H8V2H9V5H10V7H11V9H9V8H8V7H7V8Z" />
            <path fill="#19268a" d="M8 14V11H9V8H11V9H13V11H14V12H16V14Z" />
          </svg>
          divyang.dev
        </a>
        <div className="bp-navlinks">
          <a href={`${hashBase}#work`}>projects</a>
          <a
            href={hashBase ? '/blog' : '#blog'}
            aria-current={inBlog ? 'location' : undefined}
          >
            Blog
          </a>
          <a href={`${hashBase}#experience`}>experience</a>
          <a href={`${hashBase}#skills`}>skills</a>
          <a href="/resume">Résumé</a>
          <a className="nav-contact" href={`${hashBase}#contact`}>
            contact
          </a>
        </div>
      </div>
    </nav>
  )
}
