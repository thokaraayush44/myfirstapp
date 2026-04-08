import { useEffect, useState } from 'react'
import './pages.css'

export default function Skills() {
  const [enter, setEnter] = useState(false)
  useEffect(() => setEnter(true), [])

  const skillCategories = [
    {
      category: "Frontend",
      skills: [
        { name: "React.js", proficiency: 95 },
        { name: "JavaScript", proficiency: 90 },
        { name: "CSS3 & HTML5", proficiency: 85 },
        { name: "Tailwind CSS", proficiency: 90 }
      ]
    },
    {
      category: "Backend & Database",
      skills: [
        { name: "Node.js", proficiency: 85 },
        { name: "Express.js", proficiency: 80 },
        { name: "MongoDB", proficiency: 80 },
        { name: "REST APIs & JWT", proficiency: 85 }
      ]
    }
  ]

  const getLevel = (proficiency) => {
    if (proficiency >= 90) return 'Advanced'
    if (proficiency >= 75) return 'Intermediate'
    return 'Beginner'
  }

  return (
    <section className={"section skills" + (enter ? ' enter' : '')}>
      <h2>WHAT I WORK WITH</h2>
      
      <div className="skills-grid">
        {skillCategories.map((category, idx) => (
          <div key={idx} className="skill-category">
            <h3>{category.category}</h3>
            <div className="skill-items">
              {category.skills.map((skill, i) => (
                <div key={i} className="skill-item">
                  <div>
                    <label>
                      {skill.name}
                      <span className="skill-level">{getLevel(skill.proficiency)}</span>
                    </label>
                    <div className="progress-bar">
                      <div className="progress-fill" style={{ width: skill.proficiency + '%' }}></div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="additional-skills" style={{ marginTop: '50px' }}>
        <h3 style={{ marginBottom: '20px', color: '#1a1a1a' }}>Tools & Other Skills</h3>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px' }}>
          {["Git & GitHub", "VS Code", "Postman", "Vite", "Mongoose", "Nodemon", "Bcrypt", "TypeScript"].map((tool) => (
            <span key={tool} className="tech-tag">{tool}</span>
          ))}
        </div>
      </div>
    </section>
  )
}
