// Small helpers shared by all serverless functions (works on Vercel and in the local Vite dev server).

export function httpError(status, message) {
  const e = new Error(message || 'Error')
  e.status = status
  return e
}

export function getQuery(req) {
  return Object.fromEntries(new URL(req.url, 'http://localhost').searchParams)
}

export async function readJson(req) {
  if (req.body !== undefined && req.body !== null) {
    if (typeof req.body === 'string') {
      try {
        return JSON.parse(req.body)
      } catch {
        throw httpError(400, 'Invalid JSON')
      }
    }
    return req.body
  }
  const chunks = []
  let size = 0
  for await (const c of req) {
    size += c.length
    if (size > 100_000) throw httpError(413, 'Payload too large')
    chunks.push(c)
  }
  const raw = Buffer.concat(chunks).toString('utf8')
  if (!raw) return {}
  try {
    return JSON.parse(raw)
  } catch {
    throw httpError(400, 'Invalid JSON')
  }
}

export function send(res, status, data, headers = {}) {
  res.statusCode = status
  res.setHeader('Content-Type', 'application/json; charset=utf-8')
  res.setHeader('Cache-Control', 'no-store')
  res.setHeader('X-Content-Type-Options', 'nosniff')
  for (const [k, v] of Object.entries(headers)) res.setHeader(k, v)
  res.end(JSON.stringify(data))
}

export function handle(fn) {
  return async (req, res) => {
    try {
      await fn(req, res)
    } catch (e) {
      const status = e.status || 500
      if (status === 500) console.error(e)
      send(res, status, { error: status === 500 ? 'Server error' : e.message })
    }
  }
}

export function clientIp(req) {
  const fwd = String(req.headers['x-forwarded-for'] || '').split(',')[0].trim()
  return fwd || req.socket?.remoteAddress || 'unknown'
}

// Best-effort in-memory limiter. On serverless it is per warm instance, so it slows abuse
// rather than fully preventing it.
const buckets = new Map()
export function rateLimit(key, max, windowMs) {
  const now = Date.now()
  let b = buckets.get(key)
  if (!b || b.reset < now) {
    b = { count: 0, reset: now + windowMs }
    buckets.set(key, b)
  }
  b.count += 1
  if (b.count > max) throw httpError(429, 'Too many requests. Please try again later.')
}

// State-changing requests must come from our own frontend (custom header + SameSite cookie).
export function requireSameOriginMutation(req) {
  if (req.headers['x-requested-with'] !== 'portfolio') throw httpError(403, 'Forbidden')
}
