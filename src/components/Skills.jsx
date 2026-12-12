const groups = [
  {
    label: 'LANGUAGES',
    body: 'TypeScript · Python · JavaScript · SQL · Solidity · C# · Rust',
  },
  {
    label: 'FRONTEND',
    body: 'React · Next.js · Angular · TypeScript · Tailwind CSS',
  },
  {
    label: 'BACKEND',
    body: 'NestJS · Django / DRF · Express · GraphQL · Pydantic · TypeORM',
  },
  {
    label: 'AI SYSTEMS',
    body: 'Agent orchestration · provider abstraction · forced-tool schemas · output validation · context isolation · eval harnesses · local inference',
  },
  {
    label: 'DATA & INFRA',
    body: 'PostgreSQL · MongoDB · MySQL · AWS · Terraform · CDK · Docker · Kafka · Celery',
  },
  {
    label: 'SECURITY',
    body: 'OSCP · Slither · Foundry · Halmos · Echidna · smart-contract review',
  },
]

export default function Skills() {
  return (
    <section id="skills" className="wrap section">
      <h2>Skills</h2>
      <div className="skills-grid">
        {groups.map((group) => (
          <div key={group.label}>
            <h4>{group.label}</h4>
            <p>{group.body}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
