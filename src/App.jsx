
import './App.css'

function App() {
  return (
    <div className="portfolio">

      {/* NAVBAR */}
      <nav className="navbar">
        <a href="#" className="logo">DEV<span>.</span></a>

        <div className="nav-links">
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </div>

        <a href="#contact" className="nav-button">
          Let's talk ↗
        </a>
      </nav>

      {/* HERO */}
      <main className="hero">
        <div className="hero-content">

          <div className="availability">
            <span className="status-dot"></span>
            Available for opportunities
          </div>

          <p className="eyebrow">HELLO, I'M A DEVELOPER</p>

          <h1>
            Building digital
            <br />
            experiences<span>.</span>
          </h1>

          <p className="hero-description">
            I create digital solutions through code,
            creativity and continuous learning.
            Focused on building useful and meaningful projects.
          </p>

          <div className="hero-buttons">
            <a href="#projects" className="primary-button">
              Explore my work ↗
            </a>

            <a href="#contact" className="secondary-button">
              Get in touch
            </a>
          </div>

        </div>

        <div className="hero-footer">
          <span>BASED IN PORTUGAL</span>
          <span>WORKING WORLDWIDE</span>
          <span>SCROLL TO EXPLORE ↓</span>
        </div>
      </main>

      {/* ABOUT */}
      <section id="about" className="section">
        <p className="section-label">01 / ABOUT ME</p>
        <h2>Code with purpose.<br />Create with passion.</h2>
        <p className="section-description">
          I'm a developer passionate about technology,
          problem-solving and building digital experiences.
          I enjoy learning new technologies and turning
          ideas into working projects.
        </p>
      </section>

      {/* SKILLS */}
      <section id="skills" className="section">
        <p className="section-label">02 / TECHNOLOGIES</p>
        <h2>My toolbox.</h2>

        <div className="skills-grid">
          {['JavaScript', 'React', 'HTML', 'CSS', 'Python', 'Git', 'Godot', 'Node.js'].map(skill => (
            <div className="skill-card" key={skill}>
              {skill} <span>↗</span>
            </div>
          ))}
        </div>
      </section>

      {/* PROJECTS */}
      <section id="projects" className="section">
        <p className="section-label">03 / SELECTED WORK</p>
        <h2>Things I've built.</h2>

        <div className="projects-grid">
          <article className="project-card">
            <span className="project-number">PROJECT 01</span>
            <div className="project-visual">01</div>
            <h3>FINAL POINT</h3>
            <p>A 2D pixel-art game developed with Godot.</p>
            <span className="project-tech">GODOT · GDSCRIPT · GAME DEV</span>
          </article>

          <article className="project-card">
            <span className="project-number">PROJECT 02</span>
            <div className="project-visual">02</div>
            <h3>AI SHORTS FACTORY</h3>
            <p>An automated workflow for AI-powered video creation.</p>
            <span className="project-tech">PYTHON · AI · AUTOMATION</span>
          </article>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="section contact-section">
        <p className="section-label">04 / CONTACT</p>
        <h2>Have a project<br />in mind?</h2>
        <p>Let's build something great together.</p>
        <a href="mailto:your.email@example.com" className="primary-button">
          Get in touch ↗
        </a>
      </section>

      <footer>
        <span>© 2026 DEVELOPER PORTFOLIO</span>
        <span>DESIGNED & BUILT WITH REACT</span>
      </footer>

    </div>
  )
}

export default App
