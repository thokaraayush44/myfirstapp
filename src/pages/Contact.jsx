import { useEffect, useState } from 'react'
import './pages.css'

export default function Contact() {
  const [enter, setEnter] = useState(false)
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  })
  const [submitted, setSubmitted] = useState(false)

  useEffect(() => setEnter(true), [])

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)
    setFormData({ name: '', email: '', message: '' })
    setTimeout(() => setSubmitted(false), 3000)
  }

  return (
    <section className={"section contact" + (enter ? ' enter' : '')}>
      <h2>LET'S CONNECT</h2>

      <div className="contact-container">
        <div className="contact-form">
          <h3>Send a Message</h3>
          {submitted ? (
            <div className="success-message">
              ✓ Thank you! Your message has been received. I'll get back to you soon!
            </div>
          ) : (
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label htmlFor="name">Your Name</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  placeholder="John Doe"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="form-group">
                <label htmlFor="email">Email Address</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  placeholder="john@example.com"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="form-group">
                <label htmlFor="message">Message</label>
                <textarea
                  id="message"
                  name="message"
                  placeholder="Tell me about your project or how I can help..."
                  rows="5"
                  value={formData.message}
                  onChange={handleChange}
                  required
                ></textarea>
              </div>
              <button type="submit" className="contact-submit">Send Message</button>
            </form>
          )}
        </div>

        <div className="contact-info">
          <div className="contact-item">
            <span className="contact-item-icon">📧</span>
            <div className="contact-item-content">
              <h4>Email</h4>
              <p><a href="mailto:thokaraayush44@gmail.com" style={{ color: '#1563ff', textDecoration: 'none' }}>thokaraayush44@gmail.com</a></p>
            </div>
          </div>
          <div className="contact-item">
            <span className="contact-item-icon">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" style={{ color: '#1563ff' }}>
                <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v 3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
              </svg>
            </span>
            <div className="contact-item-content">
              <h4>GitHub</h4>
              <p><a href="https://github.com/thokaraayush44" target="_blank" rel="noopener noreferrer" style={{ color: '#1563ff', textDecoration: 'none' }}>github.com/thokaraayush44</a></p>
            </div>
          </div>
          <div className="contact-item">
            <span className="contact-item-icon">⏱️</span>
            <div className="contact-item-content">
              <h4>Response Time</h4>
              <p>Usually within 24–48 hours</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
