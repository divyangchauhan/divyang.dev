const jobs = [
  {
    company: 'NST Cyber',
    dates: 'SEP 2026 – PRESENT',
    role: 'Principal Software Engineer',
    body: 'Work across NST Cyber’s products and engineering teams on architecture, technical direction, engineering standards, and cross-team technical initiatives. Returned as Principal Software Engineer after my earlier tenure as Software Engineer and Team Lead.',
  },
  {
    company: 'Kleros',
    dates: 'FEB 2024 – SEP 2026 · REMOTE',
    role: 'Backend Engineer',
    stack: 'TypeScript · NestJS · PostgreSQL · EVM',
    body: 'Built and re-architected production backend systems for Kleros. Led the split of API and automation workloads into separate services and migrated 57K+ production events across databases with about one minute of downtime. Built a runtime-configurable event-ingestion service across 3 production chains feeding 23+ consumers, including a notification system serving 700+ active jurors.',
  },
  {
    company: 'NST Cyber',
    dates: 'MAR 2021 – FEB 2024 · REMOTE',
    role: 'Software Engineer → Team Lead',
    stack: 'TypeScript · NestJS · Python · AWS · Terraform',
    body: 'Progressed from founding backend engineer to leading a cross-functional team of 9. Led development of Assure v2, a multi-tenant vulnerability-triage and threat-surface-management platform used for multinational-bank customers. Authored roughly 70% of the backend, owned the database design and Terraform infrastructure, and helped replace an OutSystems platform costing about $200K/year.',
  },
]

export default function Experience() {
  return (
    <section id="experience" className="wrap section">
      <div className="section-head">
        <h2 aria-label="Experience · 5+ years building production systems">
          Experience
        </h2>
        <a href="/resume">View résumé →</a>
      </div>
      {jobs.map((job) => (
        <article className="job" key={job.dates}>
          <div>
            <h3>{job.company}</h3>
            <small>{job.dates}</small>
          </div>
          <div>
            <strong>{job.role}</strong>
            <p>{job.body}</p>
            {job.stack && <small>{job.stack}</small>}
          </div>
        </article>
      ))}
    </section>
  )
}
