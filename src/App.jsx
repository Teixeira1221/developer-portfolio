import { useEffect, useState } from 'react'
import './App.css'
import { education, experience, profile, projects, services, skills, stats } from './data.js'

const NAV = [
  ['#services', 'Services'],
  ['#projects', 'Projects'],
  ['#experience', 'Experience'],
  ['#skills', 'Skills'],
]

function GitHubIcon() {
  return (
    <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true" fill="currentColor">
      <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z" />
    </svg>
  )
}

function Section({ id, index, label, title, intro, children }) {
  return (
    <section id={id} className="section reveal">
      <p className="section-label">
        {index} / {label}
      </p>
      <h2>{title}</h2>
      {intro && <p className="section-intro">{intro}</p>}
      {children}
    </section>
  )
}

function ProjectVisual({ project }) {
  if (project.image) {
    return <img src={project.image} alt={`${project.title} screenshot`} loading="lazy" />
  }
  if (project.visual === 'terminal') {
    return (
      <div className="terminal" aria-hidden="true">
        <div className="terminal-bar">
          <i />
          <i />
          <i />
        </div>
        {project.lines.map((line) => (
          <code key={line}>{line}</code>
        ))}
      </div>
    )
  }
  return (
    <div className="pipeline" aria-hidden="true">
      {['Topic', 'Script · LLM', 'Voice · TTS', 'Images', 'Video'].map((step) => (
        <span key={step}>{step}</span>
      ))}
    </div>
  )
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const items = document.querySelectorAll('.reveal')
    if (!('IntersectionObserver' in window)) {
      items.forEach((el) => el.classList.add('visible'))
      return
    }
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible')
            observer.unobserve(entry.target)
          }
        }),
      { threshold: 0.08 },
    )
    items.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  return (
    <>
      <header className="navbar">
        <div className="container nav-inner">
          <a href="#top" className="logo" aria-label="Home">
            GDT<span>.</span>
          </a>
          <nav className={menuOpen ? 'nav-links open' : 'nav-links'} aria-label="Main">
            {NAV.map(([href, label]) => (
              <a key={href} href={href} onClick={() => setMenuOpen(false)}>
                {label}
              </a>
            ))}
            <a href={profile.github} target="_blank" rel="noreferrer" className="nav-github">
              <GitHubIcon /> GitHub
            </a>
          </nav>
          <div className="nav-actions">
            <a href="#contact" className="nav-button">
              Let's talk ↗
            </a>
            <button
              className="menu-toggle"
              aria-label="Open menu"
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((open) => !open)}
            >
              <span />
              <span />
            </button>
          </div>
        </div>
      </header>

      <main id="top" className="container">
        {/* HERO */}
        <section className="hero">
          <div className="availability">
            <span className="status-dot" />
            Open to remote work · Freelance & full-time
          </div>
          <p className="eyebrow">{profile.role}</p>
          <h1>
            I automate the boring
            <br />
            parts of the web<span>.</span>
          </h1>
          <p className="hero-description">
            I'm Gabriel, a developer from Portugal. I build scrapers, bots, monitors and web apps that save
            businesses hours of manual work every week, and I ship them with tests and documentation.
          </p>
          <div className="hero-buttons">
            <a href="#projects" className="primary-button">
              See my work ↗
            </a>
            <a href={profile.github} target="_blank" rel="noreferrer" className="secondary-button">
              <GitHubIcon /> GitHub
            </a>
          </div>
          <div className="hero-footer">
            <span>{profile.location}</span>
            <span>Remote · UTC+0</span>
            <span>Português · English</span>
          </div>
        </section>

        {/* STATS */}
        <section className="stats reveal" aria-label="Highlights">
          {stats.map((s) => (
            <div className="stat" key={s.label}>
              <strong>{s.value}</strong>
              <span>{s.label}</span>
            </div>
          ))}
        </section>

        {/* SERVICES */}
        <Section
          id="services"
          index="01"
          label="What I do"
          title="Work that runs while you sleep."
          intro="I help teams and small businesses replace repetitive manual work with reliable, documented automation."
        >
          <div className="services-grid">
            {services.map((s, i) => (
              <article className="service-card" key={s.title}>
                <span className="card-index">0{i + 1}</span>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
                <div className="tags">
                  {s.tags.map((t) => (
                    <span key={t}>{t}</span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </Section>

        {/* PROJECTS */}
        <Section
          id="projects"
          index="02"
          label="Selected work"
          title="Ideas into working software."
          intro="Automation tools with tests, CI pipelines and documentation, plus the game that earned my 20/20 final grade."
        >
          <div className="projects-grid">
            {projects.map((p) => (
              <article className={p.featured ? 'project-card wide' : 'project-card'} key={p.title}>
                <div className="project-visual">
                  <ProjectVisual project={p} />
                </div>
                <div className="project-body">
                  <span className="project-kind">{p.kind}</span>
                  <h3>{p.title}</h3>
                  <p>{p.text}</p>
                  <div className="tags">
                    {p.tech.map((t) => (
                      <span key={t}>{t}</span>
                    ))}
                  </div>
                  <div className="project-links">
                    {p.repo && (
                      <a href={p.repo} target="_blank" rel="noreferrer">
                        <GitHubIcon /> Code
                      </a>
                    )}
                    {p.live && (
                      <a href={p.live} target="_blank" rel="noreferrer">
                        Live demo ↗
                      </a>
                    )}
                    {!p.repo && !p.live && <span className="muted">Private project</span>}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </Section>

        {/* EXPERIENCE */}
        <Section id="experience" index="03" label="Experience" title="Where I've worked.">
          <div className="experience-list">
            {experience.map((e, i) => (
              <article className="experience-card" key={e.company}>
                <div className="experience-top">
                  <span className="pill">{e.type}</span>
                  <span className="card-index">0{i + 1}</span>
                </div>
                <h3>{e.company}</h3>
                <p className="subtitle">{e.subtitle}</p>
                <p>{e.text}</p>
                <ul>
                  {e.points.map((pt) => (
                    <li key={pt}>{pt}</li>
                  ))}
                </ul>
                <span className="meta">{e.tech}</span>
              </article>
            ))}
          </div>

          <h3 className="sub-heading">Education</h3>
          <div className="timeline">
            {education.map((ed) => (
              <article className="timeline-item" key={ed.school}>
                <span className="meta">{ed.when}</span>
                <h4>{ed.school}</h4>
                <p>{ed.text}</p>
                {ed.highlight && (
                  <div className="achievement">
                    <strong>{ed.highlight.value}</strong>
                    <span>{ed.highlight.label}</span>
                  </div>
                )}
              </article>
            ))}
          </div>
        </Section>

        {/* SKILLS */}
        <Section id="skills" index="04" label="Toolbox" title="Technologies I use.">
          <div className="skills-grid">
            {skills.map((g) => (
              <div className="skill-group" key={g.group}>
                <h3>{g.group}</h3>
                <div className="tags">
                  {g.items.map((s) => (
                    <span key={s}>{s}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </Section>

        {/* CONTACT */}
        <section id="contact" className="contact reveal">
          <p className="section-label">05 / Contact</p>
          <h2>
            Have a task that eats
            <br />
            your team's time?
          </h2>
          <p>Tell me what you do by hand today and I'll suggest a way to automate it.</p>
          <div className="hero-buttons center">
            <a href={`mailto:${profile.email}`} className="primary-button">
              Email me ↗
            </a>
            <a href={profile.github} target="_blank" rel="noreferrer" className="secondary-button">
              <GitHubIcon /> @Teixeira1221
            </a>
          </div>
          <a className="email" href={`mailto:${profile.email}`}>
            {profile.email}
          </a>
        </section>
      </main>

      <footer className="container footer">
        <span>© {new Date().getFullYear()} {profile.name}</span>
        <span>Built with React & Vite · Deployed with GitHub Actions</span>
      </footer>
    </>
  )
}

export default App
