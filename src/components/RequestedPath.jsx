'use client'

import { useEffect, useRef, useState, useSyncExternalStore } from 'react'
import Envelope from './Envelope'

// Next prerenders the not-found page once, as /_not-found, and serves that one
// document for every unmatched URL — so the server has no idea which path the
// visitor actually asked for, and renders this placeholder instead.
const fallback = '/the-page-you-wanted'

// Nothing to subscribe to: the path cannot change while this page is on screen,
// because navigating anywhere unmounts it.
const subscribe = () => () => {}

function readPath() {
  let path
  try {
    path = decodeURIComponent(window.location.pathname)
  } catch {
    // A malformed percent-escape throws rather than round-tripping; the raw
    // form is still more useful to the visitor than the placeholder.
    path = window.location.pathname
  }
  if (!path || path === '/') {
    return fallback
  }
  return path
}

function useRequestedPath() {
  return useSyncExternalStore(subscribe, readPath, () => fallback)
}

export default function RequestedPath() {
  const path = useRequestedPath()
  const pathRef = useRef(null)
  const [scrollable, setScrollable] = useState(false)

  useEffect(() => {
    const element = pathRef.current
    const observer = new ResizeObserver(() => {
      setScrollable(element.scrollHeight > element.clientHeight)
    })
    observer.observe(element)
    return () => observer.disconnect()
  }, [path])

  return (
    <span
      ref={pathRef}
      role={scrollable ? 'region' : undefined}
      aria-label={scrollable ? 'Requested path' : undefined}
      tabIndex={scrollable ? 0 : undefined}
    >
      {path}
    </span>
  )
}

export function ReportLink() {
  // Exclude query strings and fragments. They can contain private values.
  const path = useRequestedPath()
  return (
    <a
      className="action"
      href={`mailto:divyang@divyang.dev?subject=Broken%20link%20on%20divyang.dev&body=${encodeURIComponent(path)}`}
    >
      <Envelope /> Report by email
    </a>
  )
}
