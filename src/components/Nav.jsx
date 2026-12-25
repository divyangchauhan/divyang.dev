'use client'

import { useEffect, useRef, useState } from 'react'
import Brand from './Brand'
import { Arrow } from './Icons'

const sections = [
  ['top', 'Home'],
  ['work', 'Work'],
  ['blog', 'Blog'],
  ['experience', 'Experience'],
  ['skills', 'Skills'],
  ['contact', 'Contact'],
]

export default function Nav({ hashBase = '', currentPage = null }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const [active, setActive] = useState(hashBase ? currentPage : 'top')
  const menuButton = useRef(null)
  const nav = useRef(null)

  useEffect(() => {
    if (hashBase) return
    const targets = sections.map(([id]) => document.getElementById(id))
    const skillsTitle = document.getElementById('skills-title')
    const highlight = () => {
      // A route change can scroll the page after React detaches the nav.
      if (!nav.current) return
      const navHeight = nav.current.offsetHeight
      const atEnd =
        window.scrollY + window.innerHeight >=
        document.documentElement.scrollHeight - 2
      // On tall screens the last two anchors can land at the same position.
      if (atEnd) {
        const skillsVisible =
          window.location.hash === '#skills' &&
          skillsTitle.getBoundingClientRect().top >= navHeight
        setActive(skillsVisible ? 'skills' : 'contact')
        return
      }
      const section = targets.findLast(
        (node) => node.getBoundingClientRect().top <= navHeight + 48,
      )
      setActive(section?.id ?? 'top')
    }
    highlight()
    window.addEventListener('scroll', highlight, { passive: true })
    window.addEventListener('resize', highlight)
    window.addEventListener('hashchange', highlight)
    return () => {
      window.removeEventListener('scroll', highlight)
      window.removeEventListener('resize', highlight)
      window.removeEventListener('hashchange', highlight)
    }
  }, [hashBase])

  useEffect(() => {
    if (!menuOpen) return
    const dismiss = (event) => {
      if (!nav.current?.contains(event.target)) setMenuOpen(false)
    }
    const escape = (event) => {
      if (event.key === 'Escape') {
        setMenuOpen(false)
        menuButton.current?.focus()
      }
    }
    document.addEventListener('keydown', escape)
    document.addEventListener('pointerdown', dismiss)
    document.addEventListener('focusin', dismiss)
    return () => {
      document.removeEventListener('keydown', escape)
      document.removeEventListener('pointerdown', dismiss)
      document.removeEventListener('focusin', dismiss)
    }
  }, [menuOpen])

  function switchTheme() {
    const root = document.documentElement
    root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark'
    try {
      localStorage.setItem('theme', root.dataset.theme)
    } catch {
      // The switch still works if the browser disables storage.
    }
  }

  return (
    <nav className="bp-nav" aria-label="Main navigation" ref={nav}>
      <div className="wrap nav-inner">
        <a
          href={`${hashBase}#top`}
          onClick={() => setMenuOpen(false)}
          aria-label="divyang.dev home"
        >
          <Brand />
        </a>
        <button
          type="button"
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          className="menu-button icon-button"
          ref={menuButton}
          aria-controls="main-links"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <svg
            width="23"
            height="23"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            aria-hidden="true"
          >
            <path d={menuOpen ? 'M5 5l14 14M5 19 19 5' : 'M3 8h18M3 16h18'} />
          </svg>
        </button>
        <div className="bp-navlinks" id="main-links" data-open={menuOpen}>
          {sections.map(([id, label]) => (
            <a
              key={id}
              href={id === 'blog' && hashBase ? '/blog' : `${hashBase}#${id}`}
              aria-current={active === id ? 'location' : undefined}
              onClick={() => setMenuOpen(false)}
            >
              {label}
            </a>
          ))}
        </div>
        <div className="nav-actions">
          <button
            type="button"
            className="icon-button theme-button"
            aria-label="Toggle color theme"
            onClick={switchTheme}
          >
            <svg
              viewBox="0 0 24 24"
              width="21"
              height="21"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.7"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path
                className="moon"
                d="M20.8 14.05A9.1 9.1 0 0 1 9.95 3.2a9.1 9.1 0 1 0 10.85 10.85Z"
              />
              <g className="sun">
                <circle cx="12" cy="12" r="4.1" />
                <path d="M12 1v2m0 18v2M1 12h2m18 0h2M4.2 4.2l1.5 1.5m12.6 12.6 1.5 1.5m0-15.6-1.5 1.5M5.7 18.3l-1.5 1.5" />
              </g>
            </svg>
          </button>
          <a className="button nav-resume" href="/resume">
            Resume <Arrow />
          </a>
        </div>
      </div>
    </nav>
  )
}
