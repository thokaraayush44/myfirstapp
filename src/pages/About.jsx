import { useEffect, useState } from 'react'
import './pages.css'

export default function About() {
  const [enter, setEnter] = useState(false)
  useEffect(() => setEnter(true), [])

  const specialties = [
    {
      title: 'Backend Development',
      description: 'REST APIs with Node.js, Express, and MongoDB. JWT auth, middleware, MVC architecture.'
    },
    {
      title: 'Frontend Development',
      description: 'Responsive UIs with React and modern component libraries. Beautiful, functional designs.'
    },
    {
      title: 'Fullstack Projects',
      description: 'End-to-end projects from database schema to deployed UI — eCommerce, auth systems, and more.'
    },
    {
      title: 'Open to Opportunities',
      description: 'Actively looking for internships and collaborations. Eager to grow in a professional team.'
    }
  ]
  
  return (
    <section className={"section about" + (enter ? ' enter' : '')}>
      <h2>GET TO KNOW ME</h2>
      
      <div className="about-container">
        <div className="about-text">
          <p>
            I'm a MERN Stack Developer passionate about building complete web applications from the ground up. 
            I work across the full stack — from designing MongoDB schemas and building Express REST APIs to 
            crafting responsive React frontends.
          </p>

          <p>
            I've built real-world projects including a full-featured eCommerce platform with admin dashboards, 
            and a fullstack auth app with JWT authentication. Every project pushes my skills further.
          </p>

          <p>
            I focus on writing clean, maintainable code and follow best practices like Git version control, 
            component-driven design, and secure API development. I'm always learning — currently diving deeper 
            into TypeScript and modern deployment workflows.
          </p>
        </div>

        <div className="specialty-grid">
          {specialties.map((specialty, idx) => (
            <div key={idx} className="specialty-card">
              <h3>{specialty.title}</h3>
              <p>{specialty.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
