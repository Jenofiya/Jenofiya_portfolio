function About() {
  return (
    <section className="about-section" id="about">
      <div className="about-container">

        <p className="section-label">GET TO KNOW ME</p>

        <h1 className="about-title">
          Beyond the <span>Code.</span>
        </h1>

        <div className="about-content">
          <div className="about-intro">
            <h2>
              Hello, I'm <span>Jenofiya.</span>
            </h2>

            <p>
              I'm a Computer Science Engineering student driven by
              curiosity, creativity, and a passion for technology.
            </p>

            <p>
              I enjoy transforming ideas into practical digital
              solutions, exploring emerging technologies, and taking
              on challenges that push me beyond my comfort zone.
              From developing AI-powered applications to building
              full-stack platforms and exploring immersive AR/VR
              experiences, I believe in learning by creating.
            </p>

            <p>
              Every project, collaboration, and experience adds
              something new to my journey. I'm constantly evolving
              as a developer, with a focus on building meaningful
              technology and making ideas come to life.
            </p>
          </div>

          <div className="about-details">
            <div className="detail-card">
              <span>01</span>
              <h3>Education</h3>
              <p>B.E. Computer Science Engineering</p>
              <small>Sathyabama Institute of Science and Technology</small>
              <small>2024 – 2028</small>
            </div>

            <div className="detail-card">
              <span>02</span>
              <h3>Interests</h3>
              <p>Full-Stack Development</p>
              <p>Artificial Intelligence</p>
              <p>Cloud Computing</p>
              <p>Emerging Technologies</p>
            </div>

            <div className="detail-card">
              <span>03</span>
              <h3>Experience</h3>
              <p>TrustyBytes Internship</p>
              <p>Cisco Virtual Internship</p>
            </div>
          </div>
        </div>

      </div>
    </section>
  )
}

export default About