import { Link } from 'react-router-dom'

function Home() {
  return (
    <section className="hero" id="home">
      <div className="hero-content">

        <p className="hero-greeting">
          <span></span> HELLO, WELCOME TO MY PORTFOLIO
        </p>

        <h1>
          Hi, I'm
          <br />
          <span>JENOFIYA</span>
        </h1>

        <h2 className="hero-subtitle">
          Pre-Final Year Computer Science Engineering Student
        </h2>

        <p className="hero-description">
          Passionate about Full-Stack Development, Artificial
          Intelligence and building meaningful digital solutions.
          I enjoy transforming creative ideas into practical
          technology-driven experiences.
        </p>

        <div className="hero-buttons">
          <Link to="#projects" className="primary-button">
            Explore My Work <span>↗</span>
          </Link>

          <Link to="#contact" className="secondary-button">
            Get In Touch
          </Link>
        </div>

        <div className="hero-bottom">
          <p>FULL-STACK DEVELOPMENT</p>
          <span>•</span>
          <p>ARTIFICIAL INTELLIGENCE</p>
          <span>•</span>
          <p>CREATIVE THINKING</p>
        </div>

      </div>
    </section>
  )
}

export default Home