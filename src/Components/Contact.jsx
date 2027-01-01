import { useState } from 'react'
import './Contact.css'
import useOnScreen from '../Hooks/scroll_effect.js'
import {
  FaGithub,
  FaLinkedin,
  FaEnvelope,
  FaPaperPlane,
  FaCheckCircle,
  FaExclamationCircle,
  FaCopy,
  FaCheck,
  FaExternalLinkAlt,
} from 'react-icons/fa'

const EMAIL_ADDRESS = 'hasanjarif12538@gmail.com'
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const MAX_NAME_LENGTH = 100
const MAX_EMAIL_LENGTH = 254
const MAX_SUBJECT_LENGTH = 140
const MAX_MESSAGE_LENGTH = 5000

const INITIAL_VALUES = {
  name: '',
  email: '',
  subject: '',
  message: '',
  website: '',
}

function Contact() {
  const [ref, isVisible] = useOnScreen()
  const [values, setValues] = useState(INITIAL_VALUES)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle')
  const [errorMessage, setErrorMessage] = useState('')
  const [copied, setCopied] = useState(false)

  function handleChange(e) {
    const { name, value } = e.target
    setValues((prev) => ({ ...prev, [name]: value }))

    if (errors[name]) {
      setErrors((prev) => {
        const next = { ...prev }
        delete next[name]
        return next
      })
    }

    if (status === 'error' || status === 'success') {
      setStatus('idle')
      setErrorMessage('')
    }
  }

  function validate(formValues) {
    const nextErrors = {}
    const name = formValues.name.trim()
    const email = formValues.email.trim()
    const message = formValues.message.trim()

    if (!name) {
      nextErrors.name = 'Please enter your name.'
    } else if (name.length > MAX_NAME_LENGTH) {
      nextErrors.name = `Name must be ${MAX_NAME_LENGTH} characters or fewer.`
    }

    if (!email) {
      nextErrors.email = 'Please enter your email address.'
    } else if (email.length > MAX_EMAIL_LENGTH || !EMAIL_PATTERN.test(email)) {
      nextErrors.email = 'Please enter a valid email address.'
    }

    if (formValues.subject.trim().length > MAX_SUBJECT_LENGTH) {
      nextErrors.subject = `Subject must be ${MAX_SUBJECT_LENGTH} characters or fewer.`
    }

    if (!message) {
      nextErrors.message = 'Please write a short message.'
    } else if (message.length > MAX_MESSAGE_LENGTH) {
      nextErrors.message = `Message must be ${MAX_MESSAGE_LENGTH} characters or fewer.`
    }

    return nextErrors
  }

  async function handleCopyEmail() {
    try {
      await navigator.clipboard.writeText(EMAIL_ADDRESS)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2200)
    } catch {
      window.location.href = `mailto:${EMAIL_ADDRESS}`
    }
  }

  async function handleSubmit(e) {
    e.preventDefault()

    const validationErrors = validate(values)
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors)
      setStatus('idle')
      return
    }

    setErrors({})
    setStatus('sending')
    setErrorMessage('')

    const subject = values.subject.trim()
    const rawMessage = values.message.trim()
    const combinedMessage = subject ? `Subject: ${subject}\n\n${rawMessage}` : rawMessage
    const finalMessage =
      combinedMessage.length > MAX_MESSAGE_LENGTH ? rawMessage : combinedMessage

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: values.name.trim(),
          email: values.email.trim(),
          message: finalMessage,
          website: values.website,
        }),
      })
      const result = await response.json().catch(() => null)

      if (response.ok && result?.ok === true) {
        setStatus('success')
        setValues(INITIAL_VALUES)
      } else {
        setErrorMessage(
          result?.error ||
            'The contact API did not respond. Run the site with Vercel CLI or email me directly.',
        )
        setStatus('error')
      }
    } catch {
      setErrorMessage('Could not reach the contact service. Please try again or email me directly.')
      setStatus('error')
    }
  }

  return (
    <section
      id="contact"
      className={`contact ${isVisible ? 'is-visible' : ''}`}
      ref={ref}
    >
      <div className="contact-header">
        <span className="contact-kicker">Contact</span>
        <h2>Get In Touch</h2>
        <p className="contact-subtitle">
          Have a role, collaboration, or security project in mind? Send a message below or
          reach out directly through my links.
        </p>
      </div>

      <div className="contact-layout">
        <aside className="contact-info">
          <div className="contact-availability">
            <span className="availability-dot" aria-hidden="true" />
            <span>Open to opportunities</span>
          </div>

          <h3>Let&apos;s work together</h3>
          <p className="contact-info-copy">
            Whether you&apos;re hiring, building something new, or want to talk cybersecurity
            and full-stack engineering, feel free to drop a note.
          </p>

          <div className="contact-channels">
            <div className="contact-channel">
              <a
                href={`mailto:${EMAIL_ADDRESS}`}
                className="contact-channel-main"
              >
                <span className="contact-channel-icon" aria-hidden="true">
                  <FaEnvelope />
                </span>
                <span className="contact-channel-text">
                  <span className="contact-channel-label">Email</span>
                  <span className="contact-channel-value">{EMAIL_ADDRESS}</span>
                </span>
              </a>
              <button
                type="button"
                className="contact-copy-btn"
                onClick={handleCopyEmail}
                aria-label={copied ? 'Email copied' : 'Copy email address'}
                title={copied ? 'Copied!' : 'Copy email'}
              >
                {copied ? <FaCheck aria-hidden="true" /> : <FaCopy aria-hidden="true" />}
              </button>
            </div>

            <a
              href="https://github.com/jarif12538"
              target="_blank"
              rel="noopener noreferrer"
              className="contact-channel contact-channel--link"
            >
              <span className="contact-channel-main">
                <span className="contact-channel-icon" aria-hidden="true">
                  <FaGithub />
                </span>
                <span className="contact-channel-text">
                  <span className="contact-channel-label">GitHub</span>
                  <span className="contact-channel-value">github.com/jarif12538</span>
                </span>
              </span>
              <FaExternalLinkAlt className="contact-channel-arrow" aria-hidden="true" />
            </a>

            <a
              href="https://www.linkedin.com/in/hasan-jarif-934543345"
              target="_blank"
              rel="noopener noreferrer"
              className="contact-channel contact-channel--link"
            >
              <span className="contact-channel-main">
                <span className="contact-channel-icon" aria-hidden="true">
                  <FaLinkedin />
                </span>
                <span className="contact-channel-text">
                  <span className="contact-channel-label">LinkedIn</span>
                  <span className="contact-channel-value">Hasan Jarif</span>
                </span>
              </span>
              <FaExternalLinkAlt className="contact-channel-arrow" aria-hidden="true" />
            </a>
          </div>
        </aside>

        <form className="contact-form" onSubmit={handleSubmit} noValidate>
          <div className="contact-form-row">
            <div className="form-field">
              <label htmlFor="contact-name">
                Full Name <span aria-hidden="true">*</span>
              </label>
              <input
                id="contact-name"
                type="text"
                name="name"
                value={values.name}
                onChange={handleChange}
                placeholder="Jane Doe"
                autoComplete="name"
                maxLength={MAX_NAME_LENGTH}
                aria-invalid={Boolean(errors.name)}
                aria-describedby={errors.name ? 'contact-name-error' : undefined}
                required
              />
              {errors.name && (
                <span id="contact-name-error" className="field-error" role="alert">
                  {errors.name}
                </span>
              )}
            </div>

            <div className="form-field">
              <label htmlFor="contact-email">
                Email Address <span aria-hidden="true">*</span>
              </label>
              <input
                id="contact-email"
                type="email"
                name="email"
                value={values.email}
                onChange={handleChange}
                placeholder="jane@example.com"
                autoComplete="email"
                maxLength={MAX_EMAIL_LENGTH}
                aria-invalid={Boolean(errors.email)}
                aria-describedby={errors.email ? 'contact-email-error' : undefined}
                required
              />
              {errors.email && (
                <span id="contact-email-error" className="field-error" role="alert">
                  {errors.email}
                </span>
              )}
            </div>
          </div>

          <div className="form-field">
            <label htmlFor="contact-subject">
              Subject <span className="field-optional">(optional)</span>
            </label>
            <input
              id="contact-subject"
              type="text"
              name="subject"
              value={values.subject}
              onChange={handleChange}
              placeholder="Project collaboration, job opportunity, etc."
              maxLength={MAX_SUBJECT_LENGTH}
              aria-invalid={Boolean(errors.subject)}
              aria-describedby={errors.subject ? 'contact-subject-error' : undefined}
            />
            {errors.subject && (
              <span id="contact-subject-error" className="field-error" role="alert">
                {errors.subject}
              </span>
            )}
          </div>

          <div className="form-field">
            <div className="field-label-row">
              <label htmlFor="contact-message">
                Message <span aria-hidden="true">*</span>
              </label>
              <span className="field-count">
                {values.message.length}/{MAX_MESSAGE_LENGTH}
              </span>
            </div>
            <textarea
              id="contact-message"
              name="message"
              value={values.message}
              onChange={handleChange}
              placeholder="Tell me a bit about your project, role, or question..."
              rows="5"
              maxLength={MAX_MESSAGE_LENGTH}
              aria-invalid={Boolean(errors.message)}
              aria-describedby={errors.message ? 'contact-message-error' : undefined}
              required
            />
            {errors.message && (
              <span id="contact-message-error" className="field-error" role="alert">
                {errors.message}
              </span>
            )}
          </div>

          <div className="contact-form-trap" aria-hidden="true">
            <label htmlFor="contact-website">Leave this field empty</label>
            <input
              id="contact-website"
              type="text"
              name="website"
              value={values.website}
              onChange={handleChange}
              tabIndex="-1"
              autoComplete="off"
            />
          </div>

          <button type="submit" className="contact-submit" disabled={status === 'sending'}>
            {status === 'sending' ? (
              <>
                <span className="submit-spinner" aria-hidden="true" />
                Sending Message...
              </>
            ) : (
              <>
                Send Message
                <FaPaperPlane aria-hidden="true" />
              </>
            )}
          </button>

          {status === 'success' && (
            <div className="form-status success" role="status">
              <FaCheckCircle aria-hidden="true" />
              <span>Message sent successfully. Thanks for reaching out — I&apos;ll get back to you soon.</span>
            </div>
          )}

          {status === 'error' && (
            <div className="form-status error" role="alert">
              <FaExclamationCircle aria-hidden="true" />
              <span>{errorMessage}</span>
            </div>
          )}
        </form>
      </div>
    </section>
  )
}

export default Contact
