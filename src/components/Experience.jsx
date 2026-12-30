const jobs = [
  {
    company: 'NST Cyber',
    dates: 'Sep 2026 to present',
    role: 'Principal Software Engineer',
    stack: 'AWS, Kubernetes, Terraform, Ansible, Helm, RabbitMQ',
    highlights: [
      <>
        I manage <b>14 AWS accounts</b>, plus infrastructure on Azure and
        Contabo.
      </>,
      <>
        I stopped about <b>20 Airflow crashes</b> a month and fixed memory
        errors across 3 scan engines and 18 workers.
      </>,
      <>
        I built shared Terraform modules and standardized tools across{' '}
        <b>90+ repositories</b>.
      </>,
    ],
  },
  {
    company: 'Kleros',
    dates: 'Feb 2024 to Sep 2026',
    role: 'Senior Backend Engineer',
    stack: 'TypeScript, NestJS, PostgreSQL, EVM',
    highlights: [
      <>
        I led the API split and migrated over <b>57,000 events</b> with about a
        minute of downtime.
      </>,
      <>
        I built Atlas to relay events from 3 blockchains to <b>23+ consumers</b>{' '}
        and alert over 700 active jurors.
      </>,
    ],
  },
  {
    company: 'NST Cyber',
    dates: 'Mar 2021 to Feb 2024',
    role: 'Software Engineer → Team\u00a0Lead',
    stack: 'TypeScript, NestJS, Python, AWS, Terraform',
    highlights: [
      <>
        In January 2023, I took the lead on a <b>team of nine</b> rebuilding
        Assure for multinational banks.
      </>,
      <>
        I designed the database and wrote about 70% of the backend. Replacing
        OutSystems saved <b>about $200,000 a year</b>.
      </>,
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
            <small>
              {job.dates}
              <span className="location">Remote</span>
            </small>
          </div>
          <div>
            <strong>{job.role}</strong>
            <ul>
              {job.highlights.map((text, index) => (
                <li key={index}>{text}</li>
              ))}
            </ul>
            {job.stack && <small>{job.stack}</small>}
          </div>
        </article>
      ))}
    </section>
  )
}
