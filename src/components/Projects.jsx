'use client'

import { useState } from 'react'
import { filters, projects } from '../data/projects'
import ProjectVisual from './ProjectVisual'
import CaseStudyDialog from './CaseStudyDialog'

const categories = {
  shruti: 'APPLIED AI / DESKTOP',
  mushak: 'NATIVE TOOLS / OPEN SOURCE',
  'cooperative-ledger': 'DESKTOP / COMMUNITY',
  assure: 'SECURITY / PLATFORM',
}

function ProjectCard({ project, index, onRead }) {
  return (
    <article className="project">
      <ProjectVisual id={project.id} />
      <div className="project-content">
        <div className="project-meta">
          <span>{categories[project.id]}</span>
          <span>{String(index + 1).padStart(2, '0')}</span>
        </div>
        <div className="project-head">
          <h3>{project.name}</h3>
        </div>
        <p className="project-description">{project.description}</p>
        <div className="tags">
          {project.tech.map((item) => (
            <span key={item}>{item}</span>
          ))}
        </div>
        <div className="project-actions">
          <button
            type="button"
            onClick={onRead}
            aria-haspopup="dialog"
            aria-controls="project-case-study"
          >
            Read case study
          </button>
          {(project.storeUrl || project.productLink) && (
            <a
              className="store"
              href={project.storeUrl ?? project.productLink.href}
              aria-label={
                project.productLink?.label ?? 'Available on Microsoft Store'
              }
            >
              {project.productLink ? 'View NST Platform' : 'Microsoft Store'}{' '}
              <span aria-hidden="true">↗</span>
            </a>
          )}
        </div>
      </div>
    </article>
  )
}

export default function Projects() {
  const [filter, setFilter] = useState('all')
  const [selectedProject, setSelectedProject] = useState(null)
  const visible = projects.filter(
    (project) => filter === 'all' || project.tags.includes(filter),
  )
  return (
    <section
      id="work"
      className="wrap section work-section"
      aria-labelledby="work-title"
    >
      <div className="section-head">
        <div>
          <span className="eyebrow">01 / SELECTED WORK</span>
          <h2 id="work-title">
            Built to be useful<span className="accent-period">.</span>
          </h2>
        </div>
        <p>
          A few things I&apos;ve made.
          <br />
          And the thinking behind them.
        </p>
      </div>
      <div className="project-toolbar">
        <div className="filters" role="group" aria-label="Filter projects">
          {filters.map(({ key, label }) => (
            <button
              type="button"
              key={key}
              aria-pressed={filter === key}
              onClick={() => {
                setFilter(key)
              }}
            >
              {label}
            </button>
          ))}
        </div>
        <span className="project-count" role="status">
          {String(visible.length).padStart(2, '0')} projects
        </span>
      </div>
      <div className="project-grid">
        {visible.map((project) => (
          <ProjectCard
            key={project.id}
            project={project}
            index={projects.indexOf(project)}
            onRead={() => setSelectedProject(project)}
          />
        ))}
      </div>
      <CaseStudyDialog
        project={selectedProject}
        category={selectedProject ? categories[selectedProject.id] : ''}
        onClose={() => setSelectedProject(null)}
      />
      <div className="more">
        <span>ALSO ON MY WORKBENCH</span>
        <div>
          <a href="https://github.com/divyangchauhan/Tarpan">
            Tarpan <span aria-hidden="true">↗</span>
          </a>
          <a href="https://github.com/divyangchauhan/jobsieve">
            Jobsieve <span aria-hidden="true">↗</span>
          </a>
          <a href="https://github.com/divyangchauhan/DiffVouch">
            DiffVouch <span aria-hidden="true">↗</span>
          </a>
          <a href="https://github.com/divyangchauhan/dstack">
            Agent Skills <span aria-hidden="true">↗</span>
          </a>
        </div>
      </div>
    </section>
  )
}
