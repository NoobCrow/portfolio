import crypto from 'node:crypto'
import { httpError } from './http.js'

const COOKIE = 'pf_session'
const TTL_MS = 8 * 60 * 60 * 1000

function secret() {
  const s = process.env.SESSION_SECRET
  if (!s || s.length < 16) {
    throw httpError(503, 'Admin is not configured. Set ADMIN_PASSWORD and SESSION_SECRET.')
  }
  return s
}

const sha = (v) => crypto.createHash('sha256').update(String(v)).digest()
const sign = (payload) => crypto.createHmac('sha256', secret()).update(payload).digest('base64url')

export function checkPassword(input) {
  const pw = process.env.ADMIN_PASSWORD
  if (!pw) throw httpError(503, 'Admin is not configured. Set ADMIN_PASSWORD and SESSION_SECRET.')
  secret()
  return crypto.timingSafeEqual(sha(input), sha(pw))
}

function cookieAttrs(maxAge) {
  const secure = process.env.VERCEL ? '; Secure' : ''
  return `HttpOnly; SameSite=Strict; Path=/; Max-Age=${maxAge}${secure}`
}

export function sessionCookie() {
  const payload = Buffer.from(JSON.stringify({ exp: Date.now() + TTL_MS })).toString('base64url')
  return `${COOKIE}=${payload}.${sign(payload)}; ${cookieAttrs(TTL_MS / 1000)}`
}

export function clearCookie() {
  return `${COOKIE}=; ${cookieAttrs(0)}`
}

export function isAdmin(req) {
  try {
    const header = String(req.headers.cookie || '')
    const match = header.split(';').map((c) => c.trim()).find((c) => c.startsWith(`${COOKIE}=`))
    if (!match) return false
    const [payload, sig] = match.slice(COOKIE.length + 1).split('.')
    if (!payload || !sig) return false
    const expected = sign(payload)
    const a = Buffer.from(sig)
    const b = Buffer.from(expected)
    if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) return false
    const { exp } = JSON.parse(Buffer.from(payload, 'base64url').toString('utf8'))
    return typeof exp === 'number' && exp > Date.now()
  } catch {
    return false
  }
}

export function requireAdmin(req) {
  if (!isAdmin(req)) throw httpError(401, 'Not signed in')
}
