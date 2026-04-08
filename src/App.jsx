import './App.css'
import './pages/pages.css'
import { useState } from 'react'
import Home from './pages/Home'
import About from './pages/About'
import Skills from './pages/Skills'
import Projects from './pages/Projects'
import Contact from './pages/Contact'
import GitHub from './pages/GitHub'

function App() {
  const [page, setPage] = useState('home')

  return (
    <div className="container">
      <nav className="topnav">
        <div className="nav-brand" style={{ cursor: 'pointer' }} onClick={() => setPage('home')}>
          <div className="brand">AAYUSH</div>
          <span className="brand-subtitle">MERN STACK DEVELOPER</span>
        </div>
        <div className="nav">
          <button className={"nav-button" + (page === 'home' ? ' active' : '')} onClick={() => setPage('home')}>Home</button>
          <button className={"nav-button" + (page === 'about' ? ' active' : '')} onClick={() => setPage('about')}>About</button>
          <button className={"nav-button" + (page === 'skills' ? ' active' : '')} onClick={() => setPage('skills')}>Skills</button>
          <button className={"nav-button" + (page === 'projects' ? ' active' : '')} onClick={() => setPage('projects')}>Projects</button>
          <button className={"nav-button" + (page === 'contact' ? ' active' : '')} onClick={() => setPage('contact')}>Contact</button>
        </div>
        <button className="github-button" onClick={() => window.open('https://github.com/thokaraayush44', '_blank')}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v 3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
          </svg>
          GitHub
        </button>
      </nav>

      <main>
        {page === 'home' && <Home onNavigate={setPage} />}
        {page === 'about' && <About />}
        {page === 'skills' && <Skills />}
        {page === 'projects' && <Projects />}
        {page === 'contact' && <Contact />}
        {page === 'github' && <GitHub />}
      </main>

      <footer className="footer">
        <div className="footer-content">
          <div className="footer-left">
            <h3>AAYUSH</h3>
            <p>MERN Stack Developer | IT Student | Passionate about building full-stack applications</p>
          </div>
          <div className="footer-right">
            <h4>Quick Links</h4>
            <div className="footer-links">
              <a href="#" onClick={() => window.open('https://github.com/thokaraayush44', '_blank')}>GitHub Profile</a>
              <a href="#" onClick={() => window.location.href = 'mailto:thokaraayush44@gmail.com'}>Get In Touch</a>
              <a href="#" onClick={() => setPage('projects')}>View Projects</a>
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <p>© 2025 AAYUSH. All rights reserved. | Built with ❤️ using React</p>
        </div>
      </footer>
    </div>
  )
}

export default App
