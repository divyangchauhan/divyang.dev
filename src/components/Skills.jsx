const groups = [
  {
    label: 'AI systems',
    longNames: true,
    items: [
      'Agent orchestration',
      'Tool calling',
      'Structured outputs',
      'Context isolation',
      'Evaluation tools',
      'Regression testing',
    ],
  },
  {
    label: 'Languages and databases',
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
    label: 'Frameworks',
    items: [
      'Node.js',
      'NestJS',
      'Pydantic',
      'GraphQL',
      'React',
      'Next.js',
      'Django REST Framework',
    ],
  },
  {
    label: 'Infrastructure and messaging',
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
            <ul className={group.longNames ? 'long-names' : undefined}>
              {group.items.map((item) => (
                <li
                  key={item}
                  className={
                    item === 'Django REST Framework' ? 'wide' : undefined
                  }
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  )
}
