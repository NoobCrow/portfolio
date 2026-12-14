import { checkPassword, clearCookie, isAdmin, requireAdmin, sessionCookie } from './_lib/auth.js'
import {
  deleteMessage,
  deletePost,
  listMessages,
  listPosts,
  savePost,
} from './_lib/store.js'
import {
  clientIp,
  getQuery,
  handle,
  httpError,
  rateLimit,
  readJson,
  requireSameOriginMutation,
  send,
} from './_lib/http.js'

const str = (v, max) => String(v ?? '').trim().slice(0, max)

export default handle(async (req, res) => {
  const { action } = getQuery(req)

  if (req.method === 'GET') {
    if (action === 'me') return send(res, 200, { admin: isAdmin(req) })
    requireAdmin(req)
    if (action === 'messages') return send(res, 200, { messages: await listMessages() })
    if (action === 'posts') return send(res, 200, { posts: await listPosts({ publishedOnly: false }) })
    throw httpError(404, 'Unknown action')
  }

  if (req.method !== 'POST') throw httpError(405, 'Method not allowed')
  requireSameOriginMutation(req)

  if (action === 'login') {
    rateLimit(`login:${clientIp(req)}`, 5, 10 * 60 * 1000)
    const { password } = await readJson(req)
    if (!checkPassword(password ?? '')) throw httpError(401, 'Incorrect password')
    res.setHeader('Set-Cookie', sessionCookie())
    return send(res, 200, { ok: true })
  }

  if (action === 'logout') {
    res.setHeader('Set-Cookie', clearCookie())
    return send(res, 200, { ok: true })
  }

  requireAdmin(req)
  const body = await readJson(req)

  if (action === 'delete-message') {
    await deleteMessage(str(body.id, 100))
    return send(res, 200, { ok: true })
  }

  if (action === 'save-post') {
    const title = str(body.title, 150)
    const postBody = String(body.body ?? '').slice(0, 50_000)
    if (!title) throw httpError(400, 'Title is required')
    if (!postBody.trim()) throw httpError(400, 'Body is required')
    const tags = (Array.isArray(body.tags) ? body.tags : String(body.tags || '').split(','))
      .map((t) => str(t, 30))
      .filter(Boolean)
      .slice(0, 8)
    const post = await savePost({
      id: body.id ? str(body.id, 100) : undefined,
      slug: str(body.slug, 80),
      title,
      summary: str(body.summary, 300),
      body: postBody,
      tags,
      published: Boolean(body.published),
    })
    return send(res, 200, { post })
  }

  if (action === 'delete-post') {
    await deletePost(str(body.id, 100))
    return send(res, 200, { ok: true })
  }

  throw httpError(404, 'Unknown action')
})
