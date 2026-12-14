async function request(path, { method = 'GET', body } = {}) {
  const res = await fetch(path, {
    method,
    credentials: 'same-origin',
    headers: {
      'x-requested-with': 'portfolio',
      ...(body !== undefined ? { 'content-type': 'application/json' } : {}),
    },
    body: body !== undefined ? JSON.stringify(body) : undefined,
  })
  let data = null
  try {
    data = await res.json()
  } catch {
    /* non-JSON response */
  }
  if (!res.ok) {
    const err = new Error(data?.error || `Request failed (${res.status})`)
    err.status = res.status
    throw err
  }
  return data
}

const post = (action, body = {}) => request(`/api/admin?action=${action}`, { method: 'POST', body })

export const api = {
  github: () => request('/api/github'),
  posts: () => request('/api/posts'),
  post: (slug) => request(`/api/posts?slug=${encodeURIComponent(slug)}`),
  contact: (body) => request('/api/contact', { method: 'POST', body }),
  admin: {
    me: () => request('/api/admin?action=me'),
    login: (password) => post('login', { password }),
    logout: () => post('logout'),
    messages: () => request('/api/admin?action=messages'),
    posts: () => request('/api/admin?action=posts'),
    deleteMessage: (id) => post('delete-message', { id }),
    savePost: (p) => post('save-post', p),
    deletePost: (id) => post('delete-post', { id }),
  },
}
