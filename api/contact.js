import { addMessage } from './_lib/store.js'
import {
  clientIp,
  handle,
  httpError,
  rateLimit,
  readJson,
  requireSameOriginMutation,
  send,
} from './_lib/http.js'

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

async function notify({ name, email, message }) {
  // Optional email alert through Resend. Silent no-op unless both variables are set.
  const key = process.env.RESEND_API_KEY
  const to = process.env.CONTACT_TO
  if (!key || !to) return
  try {
    await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        from: process.env.CONTACT_FROM || 'Portfolio <onboarding@resend.dev>',
        to: [to],
        reply_to: email,
        subject: `Portfolio message from ${name}`,
        text: `${message}\n\n— ${name} <${email}>`,
      }),
    })
  } catch {
    /* the message is already stored; ignore email failures */
  }
}

export default handle(async (req, res) => {
  if (req.method !== 'POST') throw httpError(405, 'Method not allowed')
  requireSameOriginMutation(req)

  const ip = clientIp(req)
  rateLimit(`contact:${ip}`, 5, 60 * 60 * 1000)

  const body = await readJson(req)

  // Honeypot: real users never fill this hidden field.
  if (body.website) return send(res, 200, { ok: true })

  const name = String(body.name || '').trim()
  const email = String(body.email || '').trim()
  const message = String(body.message || '').trim()

  if (name.length < 1 || name.length > 100) throw httpError(400, 'Please enter your name.')
  if (email.length > 200 || !EMAIL_RE.test(email)) throw httpError(400, 'Please enter a valid email.')
  if (message.length < 10 || message.length > 3000) {
    throw httpError(400, 'Message must be between 10 and 3000 characters.')
  }

  await addMessage({ name, email, message, ip })
  await notify({ name, email, message })
  send(res, 200, { ok: true })
})
