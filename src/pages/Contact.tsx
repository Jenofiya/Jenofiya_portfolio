function Contact() {
  return (
    <section className="contact-section" id="contact">
      <div className="contact-container">
        <p className="section-label">LET'S CONNECT</p>

        <h1 className="contact-title">
          Have an Idea?
          <br />
          <span>Let's Talk.</span>
        </h1>

        <p className="contact-description">
          Have a project in mind, an opportunity to discuss,
          or just want to connect? I'd love to hear from you.
        </p>

        <div className="contact-content">
          <div className="contact-info">
            <h2>Let's start a conversation.</h2>

            <p>
              I'm always open to discussing new projects,
              creative ideas, internships and opportunities
              to collaborate.
            </p>

            <div className="contact-links">
              <a href="mailto:your-email@example.com">
                <span>Email</span>
                <span>↗</span>
              </a>

              <a
                href="https://wa.me/918754519092"
                target="_blank"
                rel="noopener noreferrer"
              >
                <span>WhatsApp · +91 87545 19092</span>
                <span>↗</span>
              </a>

              <a
                href="https://www.linkedin.com/"
                target="_blank"
                rel="noopener noreferrer"
              >
                <span>LinkedIn</span>
                <span>↗</span>
              </a>

              <a
                href="https://github.com/"
                target="_blank"
                rel="noopener noreferrer"
              >
                <span>GitHub</span>
                <span>↗</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Contact