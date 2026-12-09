const skillCategories = [
  {
    number: '01',
    title: 'Programming Languages',
    skills: ['Python', 'Java', 'C', 'JavaScript', 'TypeScript'],
  },
  {
    number: '02',
    title: 'Frontend Development',
    skills: ['HTML', 'CSS', 'JavaScript', 'TypeScript', 'React'],
  },
  {
    number: '03',
    title: 'Backend Development',
    skills: ['Java', 'Spring Boot', 'Python', 'Flask', 'REST APIs'],
  },
  {
    number: '04',
    title: 'Database Management',
    skills: ['MySQL', 'PostgreSQL', 'DBMS'],
  },
  {
    number: '05',
    title: 'AI & Data Science',
    skills: [
      'Machine Learning',
      'Computer Vision',
      'Pandas',
      'NumPy',
      'Streamlit',
      'AI Integration',
    ],
  },
  {
    number: '06',
    title: 'Tools & Technologies',
    skills: [
      'Git & GitHub',
      'VS Code',
      'IntelliJ IDEA',
      'Postman',
      'Tableau',
      'Cisco Packet Tracer',
    ],
  },
  {
    number: '07',
    title: 'Other Technical Areas',
    skills: [
      'Cloud Computing',
      'Computer Networking',
      'AR/VR Development',
      'Data Structures & Algorithms',
      'Object-Oriented Programming',
    ],
  },
]

function Skills() {
  return (
    <section className="skills-section" id="skills">
      <div className="skills-container">
        <p className="section-label">WHAT I WORK WITH</p>

        <h1 className="skills-title">
          My Technical <span>Toolkit.</span>
        </h1>

        <p className="skills-description">
          A collection of technologies, tools, and concepts
          that shape my journey as a developer.
        </p>

        <div className="skills-grid">
          {skillCategories.map((category) => (
            <div className="skill-card" key={category.number}>
              <span className="skill-number">{category.number}</span>

              <h2>{category.title}</h2>

              <div className="skill-tags">
                {category.skills.map((skill) => (
                  <span key={skill}>{skill}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Skills