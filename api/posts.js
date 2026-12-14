import { getPost, listPosts } from './_lib/store.js'
import { getQuery, handle, httpError, send } from './_lib/http.js'

export default handle(async (req, res) => {
  if (req.method !== 'GET') throw httpError(405, 'Method not allowed')
  const { slug } = getQuery(req)

  if (slug) {
    const post = await getPost(String(slug).slice(0, 100))
    if (!post) throw httpError(404, 'Post not found')
    return send(res, 200, { post }, { 'Cache-Control': 'public, s-maxage=60, stale-while-revalidate=300' })
  }

  const posts = (await listPosts()).map(({ body, ...rest }) => rest)
  send(res, 200, { posts }, { 'Cache-Control': 'public, s-maxage=60, stale-while-revalidate=300' })
})
