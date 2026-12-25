'use client'

import { useState } from 'react'
import { filters, projects } from '../data/projects'
import ProjectVisual from './ProjectVisual'
import CaseStudyDialog from './CaseStudyDialog'
import { Arrow } from './Icons'
import './Projects.css'

const categories = {
  assure: 'Security / AI',
  shruti: 'Local AI / Windows',
  mushak: 'Hardware / Windows',
  'cooperative-ledger': 'Finance / Windows',
}

const repositories = [
  ['Tarpan', 'Tarpan'],
  ['Jobsieve', 'jobsieve'],
  ['DiffVouch', 'DiffVouch'],
  ['Agent Skills', 'dstack'],
]

function ProjectCard({ project, onRead }) {
  return (
    <article className="project">
      <ProjectVisual id={project.id} />
      <div className="project-content">
        <div className="project-head">
          <h3>{project.name}</h3>
          <span className="eyebrow">{categories[project.id]}</span>
        </div>
        <p>{project.description}</p>
        <div className="tags">
          {project.tech.map((item) => (
            <span key={item}>{item}</span>
          ))}
        </div>
        <div className="project-actions">
          <button
            type="button"
            onClick={onRead}
            aria-label={`Read case study for ${project.name}`}
            aria-haspopup="dialog"
            aria-controls="project-case-study"
          >
            Read case study <Arrow direction="right" />
          </button>
          <a
            href={project.storeUrl ?? project.productLink.href}
            aria-label={
              project.productLink?.label ?? 'Available on Microsoft Store'
            }
          >
            {project.productLink ? 'NST Platform' : 'Microsoft Store'} <Arrow />
          </a>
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
        <h2 className="section-title" id="work-title">
          Selected work
        </h2>
        <div className="filters" role="group" aria-label="Filter projects">
          {filters.map(({ key, label }) => (
            <button
              type="button"
              key={key}
              aria-pressed={filter === key}
              onClick={() => setFilter(key)}
            >
              {label}
            </button>
          ))}
        </div>
        <span className="visually-hidden" role="status">
          {visible.length} {visible.length === 1 ? 'project' : 'projects'}
        </span>
      </div>
      <div className="project-grid">
        {visible.map((project) => (
          <ProjectCard
            key={project.id}
            project={project}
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
        <span>More on GitHub</span>
        <div>
          {repositories.map(([name, slug]) => (
            <a
              className="text-link"
              key={slug}
              href={`https://github.com/divyangchauhan/${slug}`}
            >
              {name} <Arrow />
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
