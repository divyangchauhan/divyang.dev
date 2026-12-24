const groups = [
  {
    number: '01',
    label: 'Intelligent systems',
    body: 'Agent orchestration, tool calling, structured outputs, context isolation, and evaluation harnesses.',
    tools: 'Python / Pydantic / Local inference',
  },
  {
    number: '02',
    label: 'Backends & data',
    body: 'Production APIs, event-driven services, multi-tenant platforms, and databases that hold up under load.',
    tools: 'TypeScript / NestJS / PostgreSQL / Redis',
  },
  {
    number: '03',
    label: 'Infrastructure',
    body: 'Reproducible deployments, reliable worker fleets, and cloud infrastructure built to be understood.',
    tools: 'AWS / Kubernetes / Terraform / RabbitMQ',
  },
  {
    number: '04',
    label: 'Everyday software',
    body: 'Native desktop tools, local AI, and small utilities that solve a real problem without getting in the way.',
    tools: 'C# / .NET / Rust / React / SQLite',
  },
]

export default function Skills() {
  return (
    <section
      id="skills"
      className="skills-section section"
      aria-labelledby="skills-title"
    >
      <div className="wrap skills-layout">
        <div className="skills-intro">
          <span className="eyebrow">03 / HOW I BUILD</span>
          <h2 id="skills-title">
            The right tool.
            <br />
            The whole picture.
          </h2>
          <p>
            I like understanding how the pieces fit together, including the
            infrastructure underneath and the person using it.
          </p>
          <span className="skills-asterisk" aria-hidden="true">
            ✳
          </span>
        </div>
        <div className="skills-grid">
          {groups.map((group) => (
            <div className="skill" key={group.number}>
              <span className="skill-number">{group.number}</span>
              <div>
                <h3>{group.label}</h3>
                <p>{group.body}</p>
                <span className="skill-tools">{group.tools}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
