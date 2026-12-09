interface AchievementItem {
  name: string
  description: string
  date?: string
  type?: string
}

interface AchievementSection {
  number: string
  title: string
  description: string
  items: AchievementItem[]
}
const achievementSections: AchievementSection[] = [
  {
    number: '01',
    title: 'Certifications',
    description:
      'Continuous learning and professional certifications across programming, AI, cloud and emerging technologies.',
    items: [
      {
        name: 'Java – NPTEL',
        description:
          'Successfully completed the NPTEL Java course and earned a Silver Badge.',
      },
      {
        name: 'Python for Data Science – NPTEL',
        description:
          'Learned Python concepts and their applications in data science.',
      },
      {
        name: 'Data Mining – NPTEL',
        description:
          'Explored data mining concepts and techniques for extracting meaningful insights from data.',
      },
      {
        name: 'Cisco Certifications',
        description:
          'Completed certifications in Cybersecurity Essentials, Introduction to Packet Tracer, Virtual Internship and Modern AI.',
      },
      {
        name: 'Solutions Architecture Virtual Experience – AWS (Forage)',
        description:
          'Completed a virtual experience focused on cloud solutions architecture.',
      },
      {
        name: 'Web3 Meets AI Bootcamp – GS Labs',
        description:
          'Participated in a two-day bootcamp exploring the intersection of Web3 and Artificial Intelligence.',
      },
      {
        name: 'CodeChef – Bronze',
        description:
          'Earned Bronze-level recognition through programming practice.',
      },
      {
        name: 'C Programming – SkillUp Online',
        description:
          'Completed programming training in C.',
      },
    ],
  },

  {
    number: '02',
    title: 'Internships',
    description:
      'Practical industry exposure and opportunities to apply technical knowledge.',
    items: [
      {
        name: 'TrustyBytes',
        date: 'June 2026',
        type: 'On-site Internship',
        description:
          'Gained practical exposure to full-stack web application development, feature validation, product enhancement and application quality workflows.',
      },
      {
        name: 'Cisco Virtual Internship',
        date: 'June – August 2025',
        type: 'Virtual Internship',
        description:
          'Explored networking fundamentals and worked with Cisco Packet Tracer to design and simulate different network topologies.',
      },
    ],
  },

  {
    number: '03',
    title: 'Activities',
    description:
      'Recognitions, innovation initiatives, competitions and contributions beyond the classroom.',
    items: [
      {
        name: 'India Book of Records – Pilot Team',
        date: '31 October 2026',
        description:
          'Was part of the Pilot Team at Sathyabama Institute of Science and Technology, Chennai, for an initiative that brought together 1,212 students to simultaneously build Generative AI applications. The achievement was recognised by the India Book of Records. The initiative involved exploring AI chatbots and Retrieval-Augmented Generation (RAG) bots, highlighting teamwork, coordination and hands-on innovation.',
      },
      {
        name: 'Smart India Hackathon 2025',
        date: '2025',
        description:
          'Contributed to an AI-based crop production recommendation solution designed to support data-driven agricultural decisions.',
      },
      {
        name: 'Published Patent – Integrated Risk Prediction System',
        date: '2026',
        description:
          'Contributed to a software-based healthcare risk prediction system addressing cardiovascular, diabetic and renal conditions.',
      },
    ],
  },
]

function Achievements() {
  return (
    <section className="achievements-section" id="achievements">
      <div className="achievements-container">
        <p className="section-label">MILESTONES & RECOGNITION</p>

        <h1 className="achievements-title">
          My <span>Achievements.</span>
        </h1>

        <p className="achievements-description">
          A journey of continuous learning, professional
          experiences and meaningful accomplishments.
        </p>

        <div className="achievement-sections">
          {achievementSections.map((section) => (
            <div className="achievement-group" key={section.number}>
              <div className="achievement-heading">
                <span>{section.number}</span>

                <div>
                  <h2>{section.title}</h2>
                  <p>{section.description}</p>
                </div>
              </div>

              <div className="achievement-grid">
                {section.items.map((item) => (
                  <div className="achievement-card" key={item.name}>
                    <span className="achievement-icon">✦</span>

                    <div className="achievement-info">
                      <h3>{item.name}</h3>

                      {item.date && (
                        <span className="achievement-date">
                          {item.date}
                        </span>
                      )}

                      {item.type && (
                        <span className="achievement-type">
                          {item.type}
                        </span>
                      )}

                      <p>{item.description}</p>
                    </div>

                    <span className="achievement-arrow">↗</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Achievements