
import './App.css'

const skills = [
  'Python',
  'Java',
  'HTML',
  'CSS',
  'MySQL',
  'GDScript',
  'Godot'
]

function App() {
  return (
    <div className="portfolio">

      {/* NAVIGATION */}
      <nav className="navbar">
        <a href="#" className="logo">GDT<span>.</span></a>

        <div className="nav-links">
          <a href="#about">About</a>
          <a href="#experience">Experience</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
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
            Open to remote opportunities
          </div>

          <p className="eyebrow">
            SELF-TAUGHT DEVELOPER · PORTUGAL
          </p>

          <h1>
            Gabriel Duarte
            <br />
            Teixeira<span>.</span>
          </h1>

          <p className="hero-description">
            Developer with a passion for technology,
            software development and creative problem-solving.
            I turn ideas into functional digital experiences.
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
          <span>AVAILABLE WORLDWIDE</span>
          <span>SCROLL TO EXPLORE ↓</span>
        </div>
      </main>

      {/* ACHIEVEMENTS */}
      <section className="stats">
        <div className="stat">
          <h2>20/20</h2>
          <p>FINAL PROJECT GRADE</p>
        </div>

        <div className="stat">
          <h2>3+</h2>
          <p>YEARS LEARNING & BUILDING</p>
        </div>

        <div className="stat">
          <h2>02</h2>
          <p>COMPANY INTERNSHIPS</p>
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="section">
        <p className="section-label">01 / ABOUT ME</p>

        <h2>
          Driven by curiosity.
          <br />
          Built through code.
        </h2>

        <p className="section-description">
          I'm Gabriel Duarte Teixeira, a developer with
          a technical background in Information Systems
          Management and Programming.

          <br /><br />

          I have over three years of practical learning
          and development experience, working with
          programming languages, databases and web
          technologies.

          <br /><br />

          I enjoy solving problems, developing independent
          projects and continuously exploring new
          technologies.
        </p>
      </section>

      {/* EDUCATION */}
      <section className="section" id="education">
        <p className="section-label">02 / EDUCATION</p>
        <h2>My education.</h2>

        <div className="timeline">
          <article className="timeline-item">
            <span className="timeline-date">CURRENTLY STUDYING</span>
            <h3>University of Algarve (UAlg)</h3>
            <p>
              Degree in Information Systems Management
              (Gestão de Sistemas de Informação).
            </p>
          </article>

          <article className="timeline-item">
            <span className="timeline-date">COMPLETED</span>
            <h3>Manuel Teixeira Gomes School</h3>
            <p>
              Professional Course in Management and
              Programming of Computer Systems
              (Técnico de Gestão e Programação de
              Sistemas Informáticos).
            </p>

            <div className="achievement">
              <strong>20/20</strong>
              <span>
                Final Aptitude Project (PAP)
                <br />
                FINAL POINT — Original 2D game
              </span>
            </div>
          </article>
        </div>
      </section>

      {/* EXPERIENCE */}
      <section className="section" id="experience">
        <p className="section-label">03 / EXPERIENCE</p>
        <h2>Where I've worked.</h2>

        <div className="experience-list">

          <article className="experience-card">
            <div className="experience-top">
              <span className="timeline-date">INTERNSHIP</span>
              <span className="experience-index">01</span>
            </div>

            <h3>Anglo Press</h3>
            <p className="company-subtitle">
              The Portugal News
            </p>

            <p className="experience-description">
              Worked on web development and technical
              projects, including:
            </p>

            <ul>
              <li>URL shortening system</li>
              <li>QR code generation</li>
              <li>Website tab management</li>
              <li>Web structures and components</li>
              <li>Database development and management</li>
            </ul>

            <span className="project-tech">
              WEB DEVELOPMENT · DATABASES · AUTOMATION
            </span>
          </article>

          <article className="experience-card">
            <div className="experience-top">
              <span className="timeline-date">INTERNSHIP</span>
              <span className="experience-index">02</span>
            </div>

            <h3>Ice Frut</h3>
            <p className="company-subtitle">
                Responsible for website and social media management,
                contributing to the company's digital presence and
                online communication.
            </p>

            <p className="experience-description">
              Worked on digital presence and online
              management, contributing to:
            </p>

            <ul>
              <li>Website management</li>
              <li>Social media management</li>
              <li>Digital content and online presence</li>
            </ul>

            <span className="project-tech">
              WEBSITE MANAGEMENT · SOCIAL MEDIA
            </span>
          </article>

        </div>
      </section>

      {/* SKILLS */}
      <section id="skills" className="section">
        <p className="section-label">04 / TECHNOLOGIES</p>
        <h2>My toolbox.</h2>

        <p className="section-description">
          Technologies and tools I've worked with
          throughout my projects and studies.
        </p>

        <div className="skills-grid">
          {skills.map(skill => (
            <div className="skill-card" key={skill}>
              {skill}
              <span>↗</span>
            </div>
          ))}
        </div>
      </section>

      {/* PROJECTS */}
      <section id="projects" className="section">
        <p className="section-label">05 / SELECTED WORK</p>
        <h2>Ideas into reality.</h2>

        <div className="projects-grid">

          <article className="project-card">
            <span className="project-number">PROJECT 01 · 20/20 PAP</span>

            <div className="project-visual final-point">
              <span>FINAL<br />POINT.</span>
            </div>

            <h3>FINAL POINT</h3>

            <p>
              An original 2D pixel-art game developed
              independently using Godot. Created as my
              final academic project, earning a perfect
              grade of 20/20.
            </p>

            <span className="project-tech">
              GODOT · GDSCRIPT · GAME DEVELOPMENT
            </span>
          </article>

          <article className="project-card">
            <span className="project-number">PROJECT 02 · AUTOMATION</span>

            <div className="project-visual ai-project">
              <span>AI<br />FACTORY.</span>
            </div>

            <h3>AI SHORTS FACTORY</h3>

            <p>
              An independent automation project designed
              to generate short-form videos using AI,
              Python, text generation and voice synthesis.
            </p>

            <span className="project-tech">
              PYTHON · AI · AUTOMATION · TTS
            </span>
          </article>

        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="section contact-section">
        <p className="section-label">06 / CONTACT</p>

        <h2>
          Let's build
          <br />
          something great.
        </h2>

        <p>
          Interested in working together?
          I'm always open to new opportunities.
        </p>

        <a
          href="mailto:gabrielduteixeira062008@gmail.com"
          className="primary-button"
        >
          Get in touch ↗
        </a>
      </section>

      {/* FOOTER */}
      <footer>
        <span>© 2026 GABRIEL DUARTE TEIXEIRA</span>
        <span>DESIGNED & BUILT WITH REACT</span>
      </footer>

    </div>
  )
}

export default App
