'use client'

import { useEffect } from 'react'

// Breathing room between the sticky nav and the section heading.
const hashSectionTopGap = 28

function scrollToHash() {
  const hash = window.location.hash.slice(1)

  if (!hash) {
    return
  }

  let targetId

  try {
    targetId = decodeURIComponent(hash)
  } catch {
    targetId = hash
  }

  const target = document.getElementById(targetId)

  if (target) {
    if (targetId === 'top') {
      window.scrollTo({ top: 0, left: 0 })
      return
    }

    const targetTop = target.getBoundingClientRect().top + window.scrollY
    // Land the heading, not the section's padding box, and clear the sticky
    // nav — whose height changes when the links wrap, so measure it.
    const targetPaddingTop =
      parseFloat(window.getComputedStyle(target).paddingTop) || 0
    // On phones the wordmark scrolls away before the section links stick.
    const nav = document.querySelector('.bp-nav')
    const navHeight = nav.offsetHeight + parseFloat(getComputedStyle(nav).top)
    const top = Math.max(
      targetTop + targetPaddingTop - navHeight - hashSectionTopGap,
      0,
    )

    window.scrollTo({ top, left: 0 })
  }
}

// The markup is server-rendered, so the browser's own anchor jump does fire on
// a deep link — but it lands flush under the sticky nav. This corrects it, and
// handles every later hashchange.
export default function HashScroll() {
  useEffect(() => {
    const nav = document.querySelector('.bp-nav')
    const sections = [...nav.querySelectorAll('.bp-navlinks a[href^="#"]')].map(
      (link) => ({
        link,
        section: document.getElementById(link.hash.slice(1)),
      }),
    )
    let current

    function markCurrentSection() {
      const top = nav.getBoundingClientRect().bottom
      // The space above the heading can belong to a child, as it does in Contact.
      const threshold = top + hashSectionTopGap + 1
      let next = sections.findLast(
        ({ section }) => section.getBoundingClientRect().top <= threshold,
      )

      // On tall screens Skills and Contact can both land at the end of the page.
      if (
        Math.ceil(window.scrollY + window.innerHeight) >=
        document.documentElement.scrollHeight
      ) {
        const target = sections.find(
          ({ link }) => link.hash === window.location.hash,
        )
        next =
          target &&
          target.section.querySelector('h2').getBoundingClientRect().top >= top
            ? target
            : sections.at(-1)
      }

      if (current === next) return
      current?.link.removeAttribute('aria-current')
      next?.link.setAttribute('aria-current', 'location')
      current = next
    }

    const observer = new ResizeObserver(markCurrentSection)
    observer.observe(document.body)
    window.addEventListener('scroll', markCurrentSection)
    window.addEventListener('resize', markCurrentSection)
    window.addEventListener('hashchange', markCurrentSection)
    return () => {
      observer.disconnect()
      window.removeEventListener('scroll', markCurrentSection)
      window.removeEventListener('resize', markCurrentSection)
      window.removeEventListener('hashchange', markCurrentSection)
    }
  }, [])

  useEffect(() => {
    let frameId
    const scroll = () => {
      window.cancelAnimationFrame(frameId)
      frameId = window.requestAnimationFrame(scrollToHash)
    }

    scroll()
    window.addEventListener('hashchange', scroll)

    return () => {
      window.cancelAnimationFrame(frameId)
      window.removeEventListener('hashchange', scroll)
    }
  }, [])

  return null
}
