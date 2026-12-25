const areas = [
  {
    name: 'Security',
    icon: <path d="M16 3 5 7v8q0 9 11 14 11-5 11-14V7L16 3Zm-5 13 3 3 7-7" />,
    body: "I wrote the access rules that keep each bank's security reports private in Assure. At Kleros I reviewed smart contracts. I earned my OSCP in 2017.",
    tools: ['CASL.js', 'AWS IAM', 'Halmos', 'Echidna'],
  },
  {
    name: 'Applied AI',
    icon: (
      <>
        <path d="m14.5 8.6-7 11.8m17 0-7-11.8M9 23h14" />
        <circle cx="16" cy="6" r="3" />
        <circle cx="6" cy="23" r="3" />
        <circle cx="26" cy="23" r="3" />
        <circle cx="16" cy="16" r="2" fill="currentColor" stroke="none" />
      </>
    ),
    body: 'I build agents that call tools and write regression tests for their output. For my own dictation app, I run both speech recognition and text editing on my PC.',
    tools: ['Python', 'Pydantic', 'whisper.cpp', 'llama.cpp'],
  },
  {
    name: 'Software engineering',
    icon: <path d="m10 9-7 7 7 7m12-14 7 7-7 7m-3-18-6 22" />,
    body: 'I write APIs and background workers, design databases and manage cloud infrastructure. I also build native Windows apps in Rust and C#.',
    tools: ['TypeScript', 'PostgreSQL', 'Kubernetes', 'Terraform'],
  },
]

export default function Skills() {
  return (
    <section
      id="skills"
      className="wrap section skills-section"
      aria-labelledby="skills-title"
    >
      <div className="section-head">
        <h2 className="section-title" id="skills-title">
          Skills
        </h2>
      </div>
      <div className="skills-grid">
        {areas.map(({ name, icon, body, tools }) => (
          <article key={name}>
            <svg
              aria-hidden="true"
              width="34"
              height="34"
              viewBox="0 0 32 32"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.9"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              {icon}
            </svg>
            <h3>{name}</h3>
            <p>{body}</p>
            <div className="tags">
              {tools.map((tool) => (
                <span key={tool}>{tool}</span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
