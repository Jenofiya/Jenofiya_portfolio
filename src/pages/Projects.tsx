const projectCategories = [
  {
    id: '01',
    title: 'Software Development',
    description: 'Building practical applications and intelligent digital solutions.',
    projects: [
      {
        name: 'CAMILLUS',
        subtitle: 'AI-Powered Hospital Reception & Appointment Management System',
        description:
          'An intelligent hospital management platform connecting administrators, hospitals, doctors and patients through a unified system.',
        tags: ['AI', 'Java', 'Spring Boot', 'MySQL'],
      },
      {
        name: 'CampusConnect',
        subtitle: 'Campus Events Management Platform',
        description:
          'A campus-focused platform where students can organize events, submit them for approval, explore activities and register for participation.',
        tags: ['React', 'Spring Boot', 'PostgreSQL'],
      },
      {
        name: 'AI-Based Crop Production',
        subtitle: 'Smart India Hackathon 2025',
        description:
          'An AI-based crop recommendation solution designed to provide data-driven agricultural insights using soil and weather parameters.',
        tags: ['AI', 'Machine Learning', 'Python'],
      },
      {
        name: 'Integrated Risk Prediction System',
        subtitle: 'Published Patent',
        description:
          'An AI-powered healthcare risk prediction system focused on cardiovascular, diabetic and renal conditions.',
        tags: ['AI', 'Machine Learning', 'Healthcare'],
      },
    ],
  },
  {
    id: '02',
    title: 'Data Science & AI',
    description: 'Applying intelligent techniques to analyze data and solve real-world problems.',
    projects: [
      {
        name: 'Smart Traffic Analysis',
        subtitle: 'Traffic Analysis & Management',
        description:
          'A computer vision-based system designed to analyze real-time traffic density and optimize traffic signal timing to reduce congestion.',
        tags: ['Computer Vision', 'Machine Learning', 'Python'],
      },
    ],
  },
  {
    id: '03',
    title: 'Hardware & Immersive Technologies',
    description: 'Exploring physical systems and immersive digital experiences.',
    projects: [
      {
        name: 'Dual Mode Junction Box',
        subtitle: 'Hardware Project',
        description:
          'A hardware project integrating switching mechanisms to support multiple operating modes.',
        tags: ['Hardware', 'Circuit Design'],
      },
      {
        name: 'AR/VR Museum',
        subtitle: 'Augmented & Virtual Reality',
        description:
          'An immersive museum experience exploring the possibilities of augmented and virtual reality.',
        tags: ['AR', 'VR', 'Immersive Technology'],
      },
    ],
  },
]

function Projects() {
  return (
    <section className="projects-section" id="projects">
      <div className="projects-container">
        <p className="section-label">MY WORK & CREATIONS</p>

        <h1 className="projects-title">
          Projects That <span>Define Me.</span>
        </h1>

        <p className="projects-description">
          A collection of ideas, experiments and solutions
          I've worked on throughout my learning journey.
        </p>

        {projectCategories.map((category) => (
          <div className="project-category" key={category.id}>
            <div className="category-heading">
              <span>{category.id}</span>
              <div>
                <h2>{category.title}</h2>
                <p>{category.description}</p>
              </div>
            </div>

            <div className="projects-grid">
              {category.projects.map((project) => (
                <article className="project-card" key={project.name}>
                  <div className="project-card-top">
                    <span className="project-label">PROJECT</span>
                    <span className="project-arrow">↗</span>
                  </div>

                  <h3>{project.name}</h3>
                  <h4>{project.subtitle}</h4>

                  <p className="project-card-description">
                    {project.description}
                  </p>

                  <div className="project-tags">
                    {project.tags.map((tag) => (
                      <span key={tag}>{tag}</span>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Projects