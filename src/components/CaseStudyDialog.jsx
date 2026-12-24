'use client'

import { useEffect, useRef } from 'react'

export default function CaseStudyDialog({ project, category, onClose }) {
  const dialogRef = useRef(null)
  const titleRef = useRef(null)

  useEffect(() => {
    const dialog = dialogRef.current
    if (!project) {
      dialog.close()
      return
    }

    if (!dialog.open) dialog.showModal()
    dialog.scrollTop = 0
    titleRef.current.focus({ preventScroll: true })

    // Native modal dialogs handle focus containment, Escape, and focus return.
    // Only a pointer outside the panel should dismiss it, not its padding.
    const dismissBackdrop = (event) => {
      if (event.target !== dialog) return
      const bounds = dialog.getBoundingClientRect()
      if (
        event.clientX < bounds.left ||
        event.clientX > bounds.right ||
        event.clientY < bounds.top ||
        event.clientY > bounds.bottom
      )
        dialog.close()
    }
    // Close after the click's pointer-focus handling, so it cannot steal the
    // focus that close() restores to the project button.
    dialog.addEventListener('click', dismissBackdrop)
    return () => dialog.removeEventListener('click', dismissBackdrop)
  }, [project])

  const study = project?.caseStudy

  return (
    <dialog
      ref={dialogRef}
      id="project-case-study"
      className="case-dialog"
      aria-labelledby={project ? 'case-study-title' : undefined}
      onClose={onClose}
    >
      {project && (
        <>
          <div className="case-dialog-toolbar">
            <span className="eyebrow">BEHIND THE BUILD / CASE STUDY</span>
            <button
              className="case-dialog-close"
              type="button"
              onClick={() => dialogRef.current.close()}
              aria-label="Close case study"
            >
              Close <span aria-hidden="true">×</span>
            </button>
          </div>
          <div className="case-dialog-body">
            <header className="case-dialog-heading">
              <span className="eyebrow">{category}</span>
              <h2 id="case-study-title" ref={titleRef} tabIndex={-1}>
                {project.name}
              </h2>
              <p>{project.description}</p>
              <div className="tags">
                {project.tech.map((item) => (
                  <span key={item}>{item}</span>
                ))}
              </div>
            </header>
            <div className="case-story">
              <p className="case-lead">{project.summary}</p>
              <h3>{study.heading}</h3>
              <div className="bp-prose">{study.body}</div>
            </div>
            <section className="case-facts" aria-labelledby="case-facts-title">
              <h3 id="case-facts-title">{study.asideHeading}</h3>
              {study.stack && <p className="case-stack">{study.stack}</p>}
              <dl className="case-metrics">
                {study.metrics.map(([label, value]) => (
                  <div className="bp-metric" key={label}>
                    <dt>{label}</dt>
                    <dd>{value}</dd>
                  </div>
                ))}
              </dl>
            </section>
            <div className="case-links">
              {study.link && (
                <a className="case-source" href={study.link.href}>
                  {study.link.label} <span aria-hidden="true">↗</span>
                </a>
              )}
              {(project.storeUrl || project.productLink) && (
                <a
                  className="case-product-link"
                  href={project.storeUrl ?? project.productLink.href}
                >
                  {project.productLink?.label ?? 'Available on Microsoft Store'}{' '}
                  <span aria-hidden="true">↗</span>
                </a>
              )}
            </div>
          </div>
        </>
      )}
    </dialog>
  )
}
