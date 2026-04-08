import { useEffect, useState } from 'react'
import './pages.css'

export default function GitHub() {
  const [enter, setEnter] = useState(false)
  useEffect(() => setEnter(true), [])

  return (
    <section className={"section" + (enter ? ' enter' : '')}>
      <h2>Connect on GitHub</h2>
      <p className="section-intro">Follow my work and collaborate on projects</p>

      <div className="github-container">
        <div className="github-card">
          <div className="github-icon">
            <svg width="80" height="80" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v 3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
            </svg>
          </div>
          <h3>Aayush Thokar</h3>
          <p>Full Stack Developer | IT Student | Open Source Enthusiast</p>
          <a href="https://github.com/thokaraayush44" target="_blank" rel="noopener noreferrer" className="github-btn">
            Visit GitHub Profile
          </a>
        </div>

        <div className="github-stats">
          <p>Check out my repositories for:</p>
          <ul>
            <li>🚀 Full-stack projects and applications</li>
            <li>📚 Learning repositories and code samples</li>
            <li>🛠️ Useful tools and utilities</li>
            <li>💡 Problem-solving and algorithm implementations</li>
          </ul>
        </div>
      </div>
    </section>
  )
}
