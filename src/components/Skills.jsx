const groups = [
  {
    label: 'AI SYSTEMS',
    items: [
      'Agent orchestration',
      'tool calling',
      'structured outputs',
      'context isolation',
      'evaluation harnesses',
      'regression testing',
    ],
  },
  {
    label: 'LANGUAGES & DATABASES',
    items: [
      'Python',
      'TypeScript',
      'JavaScript',
      'SQL',
      'PostgreSQL',
      'MySQL',
      'MongoDB',
      'Redis',
    ],
  },
  {
    label: 'FRAMEWORKS',
    items: [
      'Node.js',
      'NestJS',
      'Django REST Framework',
      'Pydantic',
      'GraphQL',
      'React',
      'Next.js',
    ],
  },
  {
    label: 'INFRASTRUCTURE & MESSAGING',
    items: [
      'AWS',
      'Kubernetes',
      'Helm',
      'Docker',
      'Terraform',
      'Airflow',
      'CI/CD',
      'Celery',
      'Kafka',
      'RabbitMQ',
    ],
  },
]

export default function Skills() {
  return (
    <section id="skills" className="wrap section">
      <h2>Skills</h2>
      <div className="skills-grid">
        {groups.map((group) => (
          <div key={group.label}>
            <h3>{group.label}</h3>
            <ul>
              {group.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  )
}
