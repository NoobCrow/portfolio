// Storage layer.
//  - Production (Vercel): MongoDB, via MONGODB_URI.
//  - Local development without MONGODB_URI: a JSON file in .data/ (never used on Vercel).
import fs from 'node:fs/promises'
import path from 'node:path'
import crypto from 'node:crypto'
import { httpError } from './http.js'

let mongoDb

async function mongo() {
  if (!mongoDb) {
    mongoDb = import('mongodb')
      .then(async ({ MongoClient }) => {
        const client = new MongoClient(process.env.MONGODB_URI, { serverSelectionTimeoutMS: 8000 })
        await client.connect()
        return client.db(process.env.MONGODB_DB || 'portfolio')
      })
      .catch((e) => {
        mongoDb = undefined
        throw e
      })
  }
  return mongoDb
}

const FILE = path.join(process.cwd(), '.data', 'store.json')

async function readFile() {
  try {
    return JSON.parse(await fs.readFile(FILE, 'utf8'))
  } catch {
    return { messages: [], posts: [] }
  }
}
let writeChain = Promise.resolve()
function writeFile(data) {
  writeChain = writeChain.then(async () => {
    await fs.mkdir(path.dirname(FILE), { recursive: true })
    await fs.writeFile(FILE, JSON.stringify(data, null, 2))
  })
  return writeChain
}

async function backend() {
  if (process.env.MONGODB_URI) {
    const db = await mongo()
    return {
      kind: 'mongodb',
      all: (n) => db.collection(n).find({}, { projection: { _id: 0 } }).toArray(),
      put: (n, doc) => db.collection(n).replaceOne({ id: doc.id }, doc, { upsert: true }),
      del: (n, id) => db.collection(n).deleteOne({ id }),
    }
  }
  if (process.env.VERCEL) throw httpError(503, 'Storage is not configured on the server.')
  return {
    kind: 'file',
    all: async (n) => (await readFile())[n] || [],
    put: async (n, doc) => {
      const d = await readFile()
      d[n] = d[n] || []
      const i = d[n].findIndex((x) => x.id === doc.id)
      if (i >= 0) d[n][i] = doc
      else d[n].push(doc)
      await writeFile(d)
    },
    del: async (n, id) => {
      const d = await readFile()
      d[n] = (d[n] || []).filter((x) => x.id !== id)
      await writeFile(d)
    },
  }
}

const byNewest = (a, b) => String(b.createdAt).localeCompare(String(a.createdAt))

// ---- messages ----
export async function addMessage({ name, email, message, ip }) {
  const s = await backend()
  const doc = { id: crypto.randomUUID(), name, email, message, ip, createdAt: new Date().toISOString() }
  await s.put('messages', doc)
  return doc
}
export async function listMessages() {
  const s = await backend()
  return (await s.all('messages')).sort(byNewest)
}
export async function deleteMessage(id) {
  const s = await backend()
  await s.del('messages', String(id))
}

// ---- posts (write-ups) ----
export const slugify = (v) =>
  String(v || '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 80)

export async function listPosts({ publishedOnly = true } = {}) {
  const s = await backend()
  const all = (await s.all('posts')).sort(byNewest)
  return publishedOnly ? all.filter((p) => p.published) : all
}
export async function getPost(slug, { publishedOnly = true } = {}) {
  const posts = await listPosts({ publishedOnly })
  return posts.find((p) => p.slug === slug) || null
}
export async function savePost(input) {
  const s = await backend()
  const existing = input.id ? (await s.all('posts')).find((p) => p.id === input.id) : null
  const slug = slugify(input.slug || input.title)
  if (!slug) throw httpError(400, 'A title or slug is required')
  const clash = (await s.all('posts')).find((p) => p.slug === slug && p.id !== existing?.id)
  if (clash) throw httpError(409, 'Another post already uses this slug')
  const now = new Date().toISOString()
  const doc = {
    id: existing?.id || crypto.randomUUID(),
    slug,
    title: input.title,
    summary: input.summary,
    body: input.body,
    tags: input.tags,
    published: Boolean(input.published),
    createdAt: existing?.createdAt || now,
    updatedAt: now,
  }
  await s.put('posts', doc)
  return doc
}
export async function deletePost(id) {
  const s = await backend()
  await s.del('posts', String(id))
}
