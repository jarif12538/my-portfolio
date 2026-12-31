import nodemailer from 'nodemailer'

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const MAX_NAME_LENGTH = 100
const MAX_EMAIL_LENGTH = 254
const MAX_MESSAGE_LENGTH = 5000

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store')
  res.setHeader('X-Content-Type-Options', 'nosniff')

  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST')
    return res.status(405).json({ error: 'Method not allowed' })
  }

  const body = req.body
  if (!body || typeof body !== 'object' || Array.isArray(body)) {
    return res.status(400).json({ error: 'Invalid request body' })
  }

  if (typeof body.website === 'string' && body.website.trim()) {
    return res.status(200).json({ ok: true })
  }

  const name = typeof body.name === 'string'
    ? body.name.replace(/[\r\n\t]+/g, ' ').trim()
    : ''
  const email = typeof body.email === 'string' ? body.email.trim() : ''
  const message = typeof body.message === 'string' ? body.message.trim() : ''

  if (
    !name ||
    name.length > MAX_NAME_LENGTH ||
    !email ||
    email.length > MAX_EMAIL_LENGTH ||
    !EMAIL_PATTERN.test(email) ||
    !message ||
    message.length > MAX_MESSAGE_LENGTH
  ) {
    return res.status(400).json({ error: 'Please enter a valid name, email, and message.' })
  }

  const emailUser = process.env.EMAIL_USER
  const emailPass = process.env.EMAIL_PASS
  if (!emailUser || !emailPass) {
    console.error('Contact email is not configured: EMAIL_USER and EMAIL_PASS are required.')
    return res.status(503).json({ error: 'The contact form is not configured yet. Please email me directly.' })
  }

  try {
    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: { user: emailUser, pass: emailPass },
    })
    await transporter.sendMail({
      from: emailUser,
      to: emailUser,
      replyTo: { name, address: email },
      subject: `Portfolio message from ${name}`,
      text: `${message}\n\nFrom: ${name} <${email}>`,
    })
    return res.status(200).json({ ok: true })
  } catch (error) {
    console.error('Failed to send portfolio contact email:', error)
    return res.status(500).json({ error: 'Could not send your message. Please try again later.' })
  }
}
