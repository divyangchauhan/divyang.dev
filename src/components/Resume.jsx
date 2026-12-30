import Link from 'next/link'
import PrintButton from './PrintButton'

const contactLinks = [
  { label: 'divyang@divyang.dev', href: 'mailto:divyang@divyang.dev' },
  { label: 'divyang.dev', href: 'https://divyang.dev' },
  {
    label: 'github.com/divyangchauhan',
    short: 'GitHub',
    href: 'https://github.com/divyangchauhan',
  },
  {
    label: 'linkedin.com/in/divyangchauhan',
    short: 'LinkedIn',
    href: 'https://linkedin.com/in/divyangchauhan',
  },
]

function SectionLabel({ children }) {
  return <h2 className="bp-resume-section">{children}</h2>
}

function Bullets({ items }) {
  return (
    <ul>
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  )
}

const skills = [
  [
    'AI Systems:',
    'agent orchestration, tool calling, structured outputs, context isolation, evaluation harnesses, regression testing',
  ],
  [
    'Languages & Databases:',
    'Python, TypeScript, JavaScript, SQL, PostgreSQL, MySQL, MongoDB, Redis',
  ],
  [
    'Frameworks:',
    'Node.js, NestJS, Django REST Framework, Pydantic, GraphQL, React, Next.js',
  ],
  [
    'Infrastructure & Messaging:',
    'AWS, Kubernetes, Helm, Docker, Terraform, Airflow, CI/CD, Celery, Kafka, RabbitMQ',
  ],
]

const education = [
  [
    'IIT Bombay, B.Tech coursework, Metallurgical Engineering & Materials Science',
    '2016',
  ],
]

const experience = [
  {
    company: 'NST Cyber, Remote',
    role: 'Principal Software Engineer',
    dates: 'Sep 2026 – Present',
    bullets: [
      'Owned platform architecture and DevOps across 14 AWS accounts, Azure, and Contabo. Combined Terraform, Ansible and Helm in one repository and separated Assure deployments from Terraform.',
      'Moved Nuclei scans from AWS to Contabo. Workers check CPU and memory across 5 hosts before accepting signed RabbitMQ jobs. Decoupled the TSM pipelines.',
      'Stopped about 20 Airflow database crashes a month. Moved PostgreSQL to dedicated 16 GiB EKS Karpenter nodes, raised memory limits and fixed connection pooling and health checks.',
      'Fixed silent failures and out-of-memory errors across 3 scan engines and 18 workers.',
      'Built reusable AWS Terraform modules for Diablo and Ifrit. Standardized tools across 90+ repositories with Pants, an ORM/ODM audit and shared agent tooling.',
    ],
  },
  {
    company: 'Kleros, Remote',
    role: 'Senior Backend Engineer',
    dates: 'Feb 2024 – Sep 2026',
    bullets: [
      'Split the NestJS backend into a scalable API and a single automation service. Set up the monorepo and moved over 57,000 events between databases with about a minute of downtime.',
      'Built the Atlas backend in NestJS. It reads events across 3 EVM chains and delivers them to 23+ consumers through Node.js EventEmitter. New contracts need no release.',
      'Removed a denial-of-service risk by replacing unbounded RPC calls with synchronized database reads.',
      'Cut dispute and staking costs by about 22% with transaction simulation and batched calls.',
    ],
  },
  {
    company: 'NST Cyber, Remote',
    role: 'Software Engineer Team Lead',
    dates: 'Jan 2023 – Feb 2024',
    bullets: [
      'Led a team of 9 building Assure v2 for multinational banks and cybersecurity resellers.',
      'Built an APT attribution workflow with the OpenAI API to match threats to specific groups.',
      'Replaced OutSystems, removing about $200,000 in annual fees. Wrote about 70% of the backend and shipped in six months with three tenancy levels, data isolation and reseller branding.',
      'Used CASL.js for five-role RBAC, attribute checks and per-user project access.',
      'With Terraform, AWS deployments took 10 to 15 minutes instead of 2 hours. Brought regression testing down from hours to under 30 minutes with Cypress.',
    ],
  },
  {
    company: 'NST Cyber, Remote',
    role: 'Software Engineer',
    dates: 'Mar 2021 – Jan 2023',
    bullets: [
      'Delivered Assure v1 concept to production in 3 months, authoring 80% of codebase and onboarding first 5 enterprise clients. Rebuilt the platform when usage outgrew its limits.',
      'Built the Tigress backend with Django REST Framework. Designed the MySQL schema for over 10 million records and cut development time for new endpoints by 60% with reusable serializers.',
      'Cut scan time by 75% by distributing Celery tasks across Tigress servers.',
    ],
  },
]

export default function Resume() {
  return (
    <main className="bp-resume-page">
      <div className="bp-no-print resume-actions">
        <Link href="/">
          <span aria-hidden="true">← </span>Back
          <span className="back-detail"> to site</span>
        </Link>
        <PrintButton />
        {/* The maintained PDF is built from the separate LaTeX résumé source. */}
        <a
          className="action primary"
          href="/assets/Divyang-Chauhan-Resume.pdf"
          download
        >
          <span aria-hidden="true">↓</span> Download PDF
        </a>
      </div>

      <article className="bp-sheet">
        <header className="bp-resume-header">
          <h1>Divyang Chauhan</h1>
          <div className="bp-resume-contacts">
            {contactLinks.map(({ label, short, href }) => (
              <a key={label} href={href}>
                {short ? (
                  <>
                    <span className="contact-full">{label}</span>
                    <span className="contact-short">{short}</span>
                  </>
                ) : (
                  label
                )}
              </a>
            ))}
          </div>
        </header>

        <SectionLabel>SUMMARY</SectionLabel>
        <p>
          Principal Software Engineer at NST Cyber with 5+ years of experience
          building and owning production backend systems, multi-tenant SaaS,
          cloud infrastructure, and platform migrations, plus hands-on work with
          AI agents and evaluation tools. Led a team of 9 building security
          software for multinational banks. OSCP certified.
        </p>

        <SectionLabel>PROFESSIONAL EXPERIENCE</SectionLabel>
        {experience.map(({ company, role, dates, bullets }) => (
          <div className="bp-resume-entry bp-avoid-break" key={role}>
            <h3>{company}</h3>
            <div className="bp-resume-row">
              <h4>{role}</h4>
              <span className="bp-resume-date">{dates}</span>
            </div>
            {bullets.length > 0 && <Bullets items={bullets} />}
          </div>
        ))}

        <SectionLabel>EDUCATION</SectionLabel>
        {education.map(([label, year]) => (
          <div className="bp-resume-row bp-avoid-break" key={label}>
            <span>{label}</span>
            <span className="bp-resume-date">{year}</span>
          </div>
        ))}

        <SectionLabel>SKILLS</SectionLabel>
        <div className="bp-resume-skills bp-avoid-break">
          {skills.map(([label, body]) => (
            <p key={label}>
              <strong>{label}</strong> {body}
            </p>
          ))}
        </div>
      </article>
    </main>
  )
}
