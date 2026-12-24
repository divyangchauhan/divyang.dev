import { Arrow } from './Icons'

const roles = [
  {
    company: 'NST Cyber',
    dates: 'Sep 2026 to present',
    role: 'Principal Software Engineer',
    body: 'I run the infrastructure behind our security products across 14 AWS accounts, Azure and Contabo. I changed how we schedule scans so workers only take on jobs when they have enough CPU and memory.',
  },
  {
    company: 'Kleros',
    dates: 'Feb 2024 to Sep 2026',
    role: 'Backend Engineer',
    body: 'I separated the public API from the software that moves disputes through arbitration. The API could then scale without running the same job twice. I moved over 57,000 events with about a minute of downtime.',
  },
  {
    company: 'NST Cyber',
    dates: 'Mar 2021 to Feb 2024',
    role: 'Software Engineer, then Team Lead',
    body: 'I started by writing a Bash script that turned scan results into reports. I went on to build the backend for Tigress and lead a team of nine building Assure for bank security teams.',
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
        <h2 id="experience-title" className="section-title">
          Experience
        </h2>
        <a className="text-link" href="/resume">
          View résumé <Arrow />
        </a>
      </div>
      <div className="timeline">
        {roles.map(({ company, role, dates, body }) => (
          <article key={dates} className="job">
            <div className="job-company">
              <h3>{company}</h3>
              <span>{dates}</span>
            </div>
            <div>
              <h4>{role}</h4>
              <p>{body}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
