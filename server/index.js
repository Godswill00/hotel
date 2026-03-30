import cors from 'cors'
import dotenv from 'dotenv'
import express from 'express'
import nodemailer from 'nodemailer'

dotenv.config()

const app = express()
const port = process.env.PORT || 5000
const destinationEmail = 'omosighogodswill@gmail.com'

app.use(cors())
app.use(express.json())

const hasSmtpConfig = () => {
  return Boolean(process.env.SMTP_HOST && process.env.SMTP_USER && process.env.SMTP_PASS)
}

const hasPlaceholderSmtpValues = () => {
  const values = [process.env.SMTP_USER, process.env.SMTP_PASS, process.env.SENDER_EMAIL]
    .filter(Boolean)
    .map((value) => value.toLowerCase())

  return values.some((value) => value.includes('your-email') || value.includes('your-app-password'))
}

const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  port: Number(process.env.SMTP_PORT || 587),
  secure: process.env.SMTP_SECURE === 'true',
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
})

const sendMail = async ({ subject, text }) => {
  if (!hasSmtpConfig()) {
    throw new Error('SMTP is not configured. Create a .env file and set SMTP_HOST, SMTP_USER, SMTP_PASS.')
  }

  if (hasPlaceholderSmtpValues()) {
    throw new Error('SMTP credentials are placeholders. Replace SMTP_USER, SMTP_PASS, and SENDER_EMAIL in .env with real values.')
  }

  await transporter.sendMail({
    from: process.env.SENDER_EMAIL || process.env.SMTP_USER,
    to: destinationEmail,
    subject,
    text,
  })
}

app.get('/api/health', (_req, res) => {
  res.json({
    ok: true,
    smtpConfigured: hasSmtpConfig(),
    smtpReady: hasSmtpConfig() && !hasPlaceholderSmtpValues(),
  })
})

app.post('/api/reservations', async (req, res) => {
  const { fullName, email, phone, checkIn, checkOut, roomType, specialRequests } = req.body

  if (!fullName || !email || !phone || !checkIn || !checkOut || !roomType) {
    return res.status(400).json({ message: 'Missing required reservation fields.' })
  }

  const message = [
    'New Reservation Request',
    '',
    `Name: ${fullName}`,
    `Email: ${email}`,
    `Phone: ${phone}`,
    `Check-in Date: ${checkIn}`,
    `Check-out Date: ${checkOut}`,
    `Room Type: ${roomType}`,
    `Message: ${specialRequests || 'No special requests.'}`,
  ].join('\n')

  try {
    await sendMail({
      subject: 'New Reservation Request',
      text: message,
    })

    return res.json({ success: true })
  } catch (error) {
    console.error('Reservation email failed:', error.message)
    return res.status(500).json({
      message: error.message || 'Failed to send reservation email.',
    })
  }
})

app.post('/api/enquiries', async (req, res) => {
  const { name, email, message } = req.body

  if (!name || !email || !message) {
    return res.status(400).json({ message: 'Missing required enquiry fields.' })
  }

  const body = [
    'New Customer Enquiry',
    '',
    `Name: ${name}`,
    `Email: ${email}`,
    `Message: ${message}`,
  ].join('\n')

  try {
    await sendMail({
      subject: 'New Customer Enquiry',
      text: body,
    })

    return res.json({ success: true })
  } catch (error) {
    console.error('Enquiry email failed:', error.message)
    return res.status(500).json({
      message: error.message || 'Failed to send enquiry email.',
    })
  }
})

app.listen(port, () => {
  console.log(`Server listening on http://localhost:${port}`)
})
