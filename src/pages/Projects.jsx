import { useEffect, useState } from 'react'
import './pages.css'

export default function Projects() {
  const [enter, setEnter] = useState(false)
  useEffect(() => setEnter(true), [])

  const projects = [
    {
      title: "eCommerce App",
      status: "Completed",
      description: "A full-featured eCommerce platform with admin dashboard, product listings, shopping cart, checkout with PayPal integration, and user authentication.",
      tech: ["React", "Node.js", "MongoDB", "PayPal API"],
      link: "https://github.com/thokaraayush44/ECoommerce-App"
    },
    {
      title: "Fullstack Auth & Todo App",
      status: "Completed",
      description: "Production-ready fullstack app with JWT-based authentication, protected routes, personal dashboard, and task management with bcrypt security.",
      tech: ["React", "Node.js", "Express", "MongoDB", "JWT"],
      link: "https://github.com/thokaraayush44/fullstack-app"
    },
    {
      title: "Portfolio Website",
      status: "In Progress",
      description: "Responsive portfolio built with React and modern CSS. Features smooth animations, skills showcase, project gallery, and contact form.",
      tech: ["React", "Vite", "CSS3", "JavaScript"],
      link: "#"
    }
  ]

  return (
    <section className={"section projects" + (enter ? ' enter' : '')}>
      <h2>WHAT I'VE BUILT</h2>

      <div className="projects-grid">
        {projects.map((project, idx) => (
          <div className="project-card" key={idx}>
            <div className="project-header"></div>
            <div className="project-content">
              <div className="project-status" style={{
                backgroundColor: project.status === 'Completed' ? '#d4f2d4' : '#fff3cd',
                color: project.status === 'Completed' ? '#2d8659' : '#856404'
              }}>
                {project.status}
              </div>
              <h3 className="project-title">{project.title}</h3>
              <p className="project-description">{project.description}</p>
              <div className="project-tech">
                {project.tech.map((tech, i) => (
                  <span key={i} className="tech-tag">{tech}</span>
                ))}
              </div>
              <div className="project-links">
                {project.link !== "#" && (
                  <a href={project.link} target="_blank" rel="noopener noreferrer">View Code →</a>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
