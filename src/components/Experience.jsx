const jobs = [
  {
    company: 'NST Cyber',
    dates: 'SEP 2026 – PRESENT · REMOTE',
    role: 'Principal Software Engineer',
    stack: 'AWS · Kubernetes · Terraform · Ansible · Helm · RabbitMQ',
    body: 'Own platform architecture and DevOps across 14 AWS accounts, Azure, and Contabo. Re-architected Nuclei scan execution around signed RabbitMQ jobs and worker fleets with live CPU/memory admission control across 5 hosts. Eliminated roughly 20 monthly Airflow PostgreSQL crashes and led reliability improvements across 3 scan engines and 18 workers. Built reusable Terraform foundations for Diablo and Ifrit and standardized engineering across 90+ repositories.',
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
    body: 'Progressed from Software Engineer (Mar 2021–Jan 2023) to Software Engineer Team Lead (Jan 2023–Feb 2024), leading a cross-functional team of 9. Led development of Assure v2, a multi-tenant vulnerability-triage and threat-surface-management platform used for multinational-bank customers. Authored roughly 70% of the backend, owned the database design and Terraform infrastructure, and helped replace an OutSystems platform costing about $200K/year.',
  },
]

export default function Experience() {
  return (
    <section
      id="experience"
      className="wrap section experience-section"
      aria-labelledby="experience-title"
    >
      <div className="section-head">
        <div>
          <span className="eyebrow">02 / THE JOURNEY</span>
          <h2 id="experience-title">
            A little more every day<span className="accent-period">.</span>
          </h2>
        </div>
        <a className="text-link" href="/resume">
          View résumé
        </a>
      </div>
      <div className="experience-summary">
        <p>
          5+ years turning complicated problems into software people rely on.
        </p>
        <span>SINCE 2021</span>
      </div>
      {jobs.map((job, index) => (
        <article className="job" key={job.dates}>
          <div className="job-company">
            <span className="job-index">0{index + 1}</span>
            <h3>{job.company}</h3>
            <small>{job.dates}</small>
          </div>
          <div>
            <div className="job-role">
              <strong>{job.role}</strong>
              {index === 0 && (
                <span className="current-label">
                  <span className="status-dot" />
                  CURRENT
                </span>
              )}
            </div>
            <p>{job.body}</p>
            {job.stack && <small>{job.stack}</small>}
          </div>
        </article>
      ))}
    </section>
  )
}
