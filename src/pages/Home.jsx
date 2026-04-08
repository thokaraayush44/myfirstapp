import { useEffect, useState } from 'react'
import './pages.css'

export default function Home({ onNavigate }) {
  const [enter, setEnter] = useState(false)
  useEffect(() => { setEnter(true) }, [])

  const stats = [
    { number: "20+", label: "Projects" },
    { number: "10+", label: "Technologies" },
    { number: "150+", label: "Commits" }
  ]

  return (
    <section className={"hero" + (enter ? ' enter' : '')}>
      <div className="hero-content">
        <div className="hero-text">
          <h1>Hi, I'm <span className="highlight">Aayush</span></h1>
          <p className="tagline">A passionate MERN Stack Developer crafting modern web experiences</p>
          <p>
            I specialize in building full-stack applications with React, Node.js, Express, and MongoDB. 
            I love turning ideas into beautiful, functional products.
          </p>

          <div className="stats">
            {stats.map((stat, idx) => (
              <div key={idx} className="stat">
                <div className="stat-number">{stat.number}</div>
                <div className="stat-label">{stat.label}</div>
              </div>
            ))}
          </div>

          <div className="home-actions">
            <button onClick={() => onNavigate?.('projects')}>View My Work</button>
            <button onClick={() => onNavigate?.('github')}>GitHub Profile</button>
            <button onClick={() => onNavigate?.('contact')}>Contact Me</button>
          </div>
        </div>

        <div className="hero-image">
          <div className="photo">
            <img src="Aayush.jpeg" alt="Aayush" />
          </div>
        </div>
      </div>
    </section>
  )
}
