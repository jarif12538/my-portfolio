import { useState } from 'react'
import './Contact.css'
import useOnScreen from '../Hooks/scroll_effect.js'
import { FaGithub, FaLinkedin, FaEnvelope, FaWhatsapp, FaFacebook } from 'react-icons/fa'

function Contact() {
  const [ref, isVisible] = useOnScreen()
  const [status, setStatus] = useState('idle')
  const [errorMessage, setErrorMessage] = useState('')

  async function handleSubmit(e) {
    e.preventDefault()
    setStatus('sending')
    setErrorMessage('')

    const form = e.currentTarget
    const data = Object.fromEntries(new FormData(form))

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      })
      const result = await response.json().catch(() => null)

      if (response.ok && result?.ok === true) {
        setStatus('success')
        form.reset()
      } else {
        setErrorMessage(
          result?.error ||
            'The contact API did not respond. Run the site with Vercel CLI or check your deployment.',
        )
        setStatus('error')
      }
    } catch {
      setErrorMessage('Could not reach the contact service. Try again or email me directly.')
      setStatus('error')
    }
  }

  return (
    <section
      id="contact"
      className={`contact ${isVisible ? 'is-visible' : ''}`}
      ref={ref}
    >
      <h2>Get In Touch</h2>
      <p>Lets secure the digital world together.</p>

      <form className="contact-form" onSubmit={handleSubmit}>
        <input type="text" name="name" placeholder="Your Name" required />
        <input type="email" name="email" placeholder="Your Email" required />
        <textarea name="message" placeholder="Your Message" rows="5" required></textarea>
        <div className="contact-form-trap" aria-hidden="true">
          <label htmlFor="contact-website">Leave this field empty</label>
          <input
            id="contact-website"
            type="text"
            name="website"
            tabIndex="-1"
            autoComplete="off"
          />
        </div>
        <button type="submit" className="btn" disabled={status === 'sending'}>
          {status === 'sending' ? 'Sending...' : 'Send Message'}
        </button>

        {status === 'success' && <p className="form-status success" role="status">Message sent! I'll get back to you soon.</p>}
        {status === 'error' && <p className="form-status error" role="alert">{errorMessage}</p>}
      </form>

      <div className="social-icons">
        <a
          href="mailto:hasanjarif12538@gmail.com"
          target="_blank"
          rel="noreferrer"
          className="icon-link"
          aria-label="Email"
        >
          <FaEnvelope />
        </a>

        <a
          href="Whatsapp://send?phone=01537291547"
          target="_blank"
          rel="noreferrer"
          className="icon-link"
          aria-label="WhatsApp"
        >
          <FaWhatsapp />
        </a>

        <a
          href="https://www.facebook.com/hasan.jarif.14"
          target="_blank"
          rel="noreferrer"
          className="icon-link"
          aria-label="Facebook"
        >
          <FaFacebook />
        </a>

        <a
          href="https://github.com/jarif12538"
          target="_blank"
          rel="noreferrer"
          className="icon-link"
          aria-label="GitHub"
        >
          <FaGithub />
        </a>

        <a
          href="https://www.linkedin.com/in/hasan-jarif-934543345"
          target="_blank"
          rel="noreferrer"
          className="icon-link"
          aria-label="LinkedIn"
        >
          <FaLinkedin />
        </a>


      </div>
    </section>
  )
}

export default Contact