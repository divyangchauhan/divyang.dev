const groups = [
  {
    label: 'AI SYSTEMS',
    body: 'Agent orchestration · tool calling · structured outputs · context isolation · evaluation harnesses · regression testing',
  },
  {
    label: 'LANGUAGES & DATABASES',
    body: 'Python · TypeScript · JavaScript · SQL · PostgreSQL · MySQL · MongoDB · Redis',
  },
  {
    label: 'FRAMEWORKS',
    body: 'Node.js · NestJS · Django REST Framework · Pydantic · GraphQL · React · Next.js',
  },
  {
    label: 'INFRASTRUCTURE & MESSAGING',
    body: 'AWS · Kubernetes · Helm · Docker · Terraform · Airflow · CI/CD · Celery · Kafka · RabbitMQ',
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
