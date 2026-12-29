const jobs = [
  {
    company: 'NST Cyber',
    dates: 'SEP 2026 – PRESENT · REMOTE',
    role: 'Principal Software Engineer',
    stack: 'AWS · Kubernetes · Terraform · Ansible · Helm · RabbitMQ',
    highlights: [
      'I manage infrastructure across 14 AWS accounts, Azure and Contabo. I fixed a database issue that crashed Airflow about 20 times a month.',
      'I improved reliability across 3 scan engines and 18 workers. Nuclei workers check CPU and memory across 5 hosts before accepting signed RabbitMQ jobs.',
      'I built shared Terraform configurations for Diablo and Ifrit and standardized tooling across 90+ repositories.',
    ],
  },
  {
    company: 'Kleros',
    dates: 'FEB 2024 – SEP 2026 · REMOTE',
    role: 'Senior Backend Engineer',
    stack: 'TypeScript · NestJS · PostgreSQL · EVM',
    highlights: [
      'I led the split of the API and automation services and moved over 57,000 events between databases with about a minute of downtime.',
      'I built a service that reads events from 3 blockchains. We could add contracts without a release. At least 23 consumers used that data, including a notification service for over 700 active jurors.',
    ],
  },
  {
    company: 'NST Cyber',
    dates: 'MAR 2021 – FEB 2024 · REMOTE',
    role: 'Software Engineer → Team\u00a0Lead',
    stack: 'TypeScript · NestJS · Python · AWS · Terraform',
    highlights: [
      'I joined as a software engineer and became team lead in January 2023. Our team of 9 rebuilt Assure, a vulnerability management platform for multinational banks.',
      'I wrote about 70% of the backend, designed the database and managed the Terraform infrastructure. The rebuild replaced an OutSystems subscription that cost about $200,000 a year.',
    ],
  },
]

export default function Experience() {
  return (
    <section id="experience" className="wrap section">
      <div className="section-head">
        <h2 aria-label="Experience · 5+ years building production systems">
          Experience
        </h2>
        <a href="/resume">
          View résumé <span aria-hidden="true">→</span>
        </a>
      </div>
      {jobs.map((job) => (
        <article className="job" key={job.dates}>
          <div>
            <h3>{job.company}</h3>
            <small>{job.dates}</small>
          </div>
          <div>
            <strong>{job.role}</strong>
            <ul>
              {job.highlights.map((text) => (
                <li key={text}>{text}</li>
              ))}
            </ul>
            {job.stack && <small>{job.stack}</small>}
          </div>
        </article>
      ))}
    </section>
  )
}
