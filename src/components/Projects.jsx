'use client'

import { Fragment, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { filters, projects } from '../data/projects'
import ProjectIcon from './ProjectIcon'

// Untagged projects only appear in the external links.
const studies = projects.filter((project) => project.tags.length > 0)

const otherProjects = [
  ['Kleros Atlas', 'https://kleros.io'],
  ['Tarpan', 'https://github.com/divyangchauhan/Tarpan'],
  ['JobSieve', 'https://github.com/divyangchauhan/jobsieve'],
  ['DiffVouch', 'https://github.com/divyangchauhan/DiffVouch'],
  ['Agent Skills', 'https://github.com/divyangchauhan/dstack'],
]

function StudyChevron() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
    >
      <path d="m3 6 5 5 5-5" stroke="currentColor" strokeWidth="2" />
    </svg>
  )
}

function ProjectCard({ project, open, onToggle, toggle }) {
  const destination = project.productLink?.label ?? 'Microsoft Store'
  return (
    <article className="project" aria-labelledby={project.id}>
      <div className="project-head">
        <ProjectIcon id={project.id} />
        <h3 id={project.id}>{project.name}</h3>
      </div>
      <strong className="result">{project.outcome}</strong>
      <p>{project.description}</p>
      <div className="tags">
        {project.tech.map((item) => (
          <span key={item}>{item}</span>
        ))}
      </div>
      <div className="project-actions">
        <button
          ref={open ? toggle : null}
          type="button"
          onClick={onToggle}
          aria-controls={open ? `study-${project.id}` : undefined}
          aria-expanded={open}
          aria-label={`${open ? 'Close' : 'Read'} case study for ${project.name}`}
        >
          {open ? 'Close' : 'Read case study'}
          <StudyChevron />
        </button>
        {(project.storeUrl || project.productLink) && (
          <a
            href={project.storeUrl ?? project.productLink.href}
            aria-label={`${destination}, ${project.name}`}
          >
            {destination} <span aria-hidden="true">↗</span>
          </a>
        )}
      </div>
    </article>
  )
}

function CaseStudy({ project, close }) {
  const study = project.caseStudy

  return (
    <section
      className="bp-case"
      id={`study-${project.id}`}
      aria-label={`${project.name} case study`}
    >
      <div className="case-intro">
        <h3>
          <ProjectIcon id={project.id} />
          {project.name}
        </h3>
        <p>{project.summary}</p>
      </div>
      <div className="bp-prose">
        <h4>{study.heading}</h4>
        {study.body}
      </div>
      <div className="case-facts">
        <h4>{study.asideHeading}</h4>
        <dl>
          {study.metrics.map(([label, value]) => (
            <div key={label}>
              <dt>{label}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
        {study.stack && (
          <p className="case-stack">
            <strong>Also used</strong> {study.stack}
          </p>
        )}
      </div>
      <div className="case-actions">
        <button
          className="case-close"
          aria-label="Close case study"
          type="button"
          onClick={close}
        >
          <span>
            Close<span className="case-detail"> case study</span>
          </span>
          <StudyChevron />
        </button>
        {study.link && (
          <a
            href={study.link.href}
            aria-label={`View on GitHub, ${project.name}`}
          >
            View on GitHub <span aria-hidden="true">↗</span>
          </a>
        )}
      </div>
    </section>
  )
}

export default function Projects() {
  const [filter, setFilter] = useState('selected')
  const [open, setOpen] = useState(null)
  const visible =
    filter === 'all'
      ? studies
      : studies.filter((project) => project.tags.includes(filter))
  const category = filters.find(({ key }) => key === filter).label

  const grid = useRef(null)
  const categories = useRef(null)
  const toggle = useRef(null)
  const [columns, setColumns] = useState(1)

  // Insert the study after the whole row so Tab follows the visible card order.
  useEffect(() => {
    const element = grid.current
    const observer = new ResizeObserver(() => {
      setColumns(
        getComputedStyle(element).gridTemplateColumns.split(' ').length,
      )
    })
    observer.observe(element)
    return () => observer.disconnect()
  }, [filter])

  // A previous study can collapse above this one, moving the new content
  // outside the viewport. Measure after the grid has finished reflowing.
  useLayoutEffect(() => {
    if (!open) return
    const button = toggle.current
    const card = button.closest('article')
    const { top, bottom } = card.getBoundingClientRect()
    const navHeight = document
      .querySelector('.bp-nav')
      .getBoundingClientRect().bottom
    const bar = categories.current.getBoundingClientRect()
    const clipped = bar.top < navHeight && bar.bottom > navHeight
    if (clipped || top < navHeight || bottom > innerHeight - 220) {
      // Keep the card for context unless it would push the story off screen.
      const target = bottom - top + 320 <= innerHeight ? card : button
      window.scrollBy({
        top: target.getBoundingClientRect().top - navHeight - 12,
        behavior: 'instant',
      })
    }
  }, [open])

  function close() {
    const button = toggle.current
    button.focus({ preventScroll: true })
    button.scrollIntoView({ block: 'nearest', behavior: 'instant' })
    setOpen(null)
  }

  const cards = visible.map((project, index) => (
    <Fragment key={project.id}>
      {filter === 'all' && index === Math.ceil(visible.length / 2) && (
        <a className="change-category" href="#work">
          Back to filters <span aria-hidden="true">↑</span>
        </a>
      )}
      <ProjectCard
        project={project}
        open={open === project}
        toggle={toggle}
        onToggle={() => setOpen(open === project ? null : project)}
      />
    </Fragment>
  ))
  if (open) {
    const endOfRow = Math.ceil((visible.indexOf(open) + 1) / columns) * columns
    cards.splice(
      endOfRow,
      0,
      <CaseStudy key={`study-${open.id}`} project={open} close={close} />,
    )
  }

  return (
    <section id="work" className="wrap section">
      <div className="section-head">
        <div>
          <h2>{category} projects</h2>
          <span className="study-count" role="status">
            <span className="sr-only">{category} projects, </span>
            {visible.length} of {studies.length} case studies
          </span>
        </div>
        <div
          ref={categories}
          className="filters"
          role="group"
          aria-label="Project categories"
        >
          {filters.map(({ key, label }) => (
            <button
              type="button"
              key={key}
              aria-pressed={filter === key}
              onClick={() => {
                if (filter === key) return
                setFilter(key)
                setOpen(null)
              }}
            >
              {label}
            </button>
          ))}
        </div>
      </div>
      <div
        ref={grid}
        className={visible.length === 3 ? 'project-grid three' : 'project-grid'}
        onKeyDownCapture={(event) => {
          if (open && event.key === 'Escape') close()
        }}
      >
        {cards}
      </div>
      {filter === 'all' && (
        <a className="back-to-filters" href="#work">
          Back to filters <span aria-hidden="true">↑</span>
        </a>
      )}
      <div className="more">
        <h3>Project websites and repositories</h3>
        {otherProjects
          .filter(
            ([, url]) => !visible.some((p) => p.productLink?.href === url),
          )
          .map(([name, url]) => (
            <a href={url} key={url}>
              {name} <span aria-hidden="true">↗</span>
            </a>
          ))}
      </div>
    </section>
  )
}
