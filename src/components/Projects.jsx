'use client'

import { useState } from 'react'
import { filters, projects } from '../data/projects'
import ProjectIcon from './ProjectIcon'

function ProjectCard({ project, open, onToggle }) {
  const study = project.caseStudy
  return (
    <article className="project">
      <div className="project-head">
        <ProjectIcon id={project.id} />
        <h3>{project.name}</h3>
        <button
          type="button"
          onClick={onToggle}
          aria-expanded={open}
          aria-label={open ? 'Close ×' : 'Read case study →'}
        >
          {open ? (
            'Close ×'
          ) : (
            <>
              <span>Read case study</span> ↗
            </>
          )}
        </button>
      </div>
      <p>{project.description}</p>
      <div className="tags">
        {project.tech.map((item) => (
          <span key={item}>{item}</span>
        ))}
      </div>
      {(project.storeUrl || project.productLink) && (
        <a
          className="store"
          href={project.storeUrl ?? project.productLink.href}
        >
          {project.productLink?.label ?? 'Available on Microsoft Store'} →
        </a>
      )}
      {open && (
        <div className="bp-case">
          <div className="bp-prose">
            <p>{project.summary}</p>
          </div>
          <h4>{study.heading}</h4>
          <div className="bp-prose">{study.body}</div>
          <h4>{study.asideHeading}</h4>
          {study.stack && <p>{study.stack}</p>}
          {study.metrics.map(([label, value]) => (
            <div className="bp-metric" key={label}>
              <span>{label}</span>
              <strong>{value}</strong>
            </div>
          ))}
          {study.link && <a href={study.link.href}>{study.link.label}</a>}
        </div>
      )}
    </article>
  )
}

export default function Projects() {
  const [filter, setFilter] = useState('selected')
  const [open, setOpen] = useState(null)
  const visible = projects.filter((project) => project.tags.includes(filter))
  return (
    <section id="work" className="wrap section">
      <div className="section-head">
        <h2>Selected projects</h2>
        <div className="filters">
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
      <p className="more">
        Other projects · <a href="https://kleros.io">Kleros Atlas</a>,{' '}
        <a href="https://github.com/divyangchauhan/Tarpan">Tarpan</a>,{' '}
        <a href="https://github.com/divyangchauhan/jobsieve">Jobsieve</a>,{' '}
        <a href="https://github.com/divyangchauhan/DiffVouch">DiffVouch</a> and{' '}
        <a href="https://github.com/divyangchauhan/dstack">Agent Skills</a>
      </p>
    </section>
  )
}
