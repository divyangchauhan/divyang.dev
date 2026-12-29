'use client'

import { useLayoutEffect, useRef, useState } from 'react'
import { filters, projects } from '../data/projects'
import ProjectIcon from './ProjectIcon'

const otherProjects = [
  ['Kleros Atlas', 'https://kleros.io'],
  ['Tarpan', 'https://github.com/divyangchauhan/Tarpan'],
  ['JobSieve', 'https://github.com/divyangchauhan/jobsieve'],
  ['DiffVouch', 'https://github.com/divyangchauhan/DiffVouch'],
  ['Agent Skills', 'https://github.com/divyangchauhan/dstack'],
]

function ProjectCard({ project, open, onToggle }) {
  const study = project.caseStudy
  const repository =
    study.link?.href ??
    (project.productLink?.href.startsWith('https://github.com/')
      ? project.productLink.href
      : null)
  const toggle = useRef(null)
  const panelId = `study-${project.id}`

  // A previous study can collapse above this one, moving the new content
  // outside the viewport. Measure after the grid has finished reflowing.
  useLayoutEffect(() => {
    if (!open) return
    const button = toggle.current
    const { top, bottom } = button.getBoundingClientRect()
    if (
      top < document.querySelector('.bp-nav').offsetHeight ||
      bottom > innerHeight / 2
    ) {
      button.scrollIntoView({ block: 'start', behavior: 'instant' })
    }
  }, [open])

  function close() {
    const button = toggle.current
    button.focus({ preventScroll: true })
    button.scrollIntoView({ block: 'nearest', behavior: 'instant' })
    onToggle()
  }

  return (
    <article
      className="project"
      aria-labelledby={project.id}
      onKeyDownCapture={(event) => {
        if (open && event.key === 'Escape') close()
      }}
    >
      <div className="project-card">
        <div className="project-head">
          <ProjectIcon id={project.id} />
          <h3 id={project.id}>{project.name}</h3>
        </div>
        <p>{project.description}</p>
        <div className="tags">
          {project.tech.map((item) => (
            <span key={item}>{item}</span>
          ))}
        </div>
        <div className="project-actions">
          <button
            ref={toggle}
            type="button"
            onClick={onToggle}
            aria-controls={open ? panelId : undefined}
            aria-expanded={open}
            aria-label={`${open ? 'Close' : 'Read'} case study for ${project.name}`}
          >
            {open ? 'Close' : 'Read case study'}
            <svg
              width="16"
              height="16"
              viewBox="0 0 16 16"
              fill="none"
              aria-hidden="true"
            >
              <path d="m3 6 5 5 5-5" stroke="currentColor" strokeWidth="2" />
            </svg>
          </button>
          {(project.storeUrl || project.productLink) && (
            <a href={project.storeUrl ?? project.productLink.href}>
              {project.productLink?.label ?? 'Microsoft Store'}{' '}
              <span aria-hidden="true">↗</span>
            </a>
          )}
        </div>
      </div>
      {open && (
        <section
          className="bp-case"
          id={panelId}
          aria-label={`${project.name} case study`}
        >
          <div className="case-intro">
            <h4>{project.name}</h4>
            <p>{project.summary}</p>
          </div>
          <div className="case-facts">
            <h5>{study.asideHeading}</h5>
            <dl>
              {study.metrics.map(([label, value]) => (
                <div key={label}>
                  <dt>{label}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
            </dl>
            {study.stack && <p>{study.stack}</p>}
          </div>
          <div className="bp-prose">
            <h5>{study.heading}</h5>
            {study.body}
          </div>
          <div className="case-actions">
            <button className="case-close" type="button" onClick={close}>
              Close case study <span aria-hidden="true">↑</span>
            </button>
            {repository && (
              <a
                href={repository}
                aria-label={`View on GitHub, ${project.name}`}
              >
                View on GitHub <span aria-hidden="true">↗</span>
              </a>
            )}
          </div>
        </section>
      )}
    </article>
  )
}

export default function Projects() {
  const [filter, setFilter] = useState('selected')
  const [open, setOpen] = useState(null)
  const visible = projects.filter((project) => project.tags.includes(filter))
  const category = filters.find(({ key }) => key === filter).label

  return (
    <section id="work" className="wrap section">
      <div className="section-head">
        <h2>{category} projects</h2>
        <div className="filters" role="group" aria-label="Project categories">
          {filters.map(({ key, label }) => (
            <button
              type="button"
              key={key}
              aria-pressed={filter === key}
              onClick={() => {
                setFilter(key)
                setOpen(null)
              }}
            >
              {label}
            </button>
          ))}
        </div>
        <span className="sr-only" role="status">
          {visible.length} {category} projects
        </span>
      </div>
      <div className="project-grid">
        {visible.map((project) => (
          <ProjectCard
            key={project.id}
            project={project}
            open={open === project.id}
            onToggle={() => setOpen(open === project.id ? null : project.id)}
          />
        ))}
      </div>
      <div className="more">
        <strong>Other projects</strong>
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
