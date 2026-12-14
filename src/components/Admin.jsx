import { useState } from 'react'
import { ArrowLeft, FilePlus2, LogOut, Mail, Trash2 } from 'lucide-react'
import { api } from '../lib/api'
import { useAsync } from '../lib/hooks'
import { fmtDate } from './Writing'

const field =
  'w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 outline-none focus:border-emerald-500 dark:border-slate-700 dark:bg-ink dark:text-white'
const btn =
  'inline-flex items-center gap-2 rounded-lg bg-emerald-500 px-4 py-2 text-sm font-semibold text-slate-950 transition hover:bg-emerald-400 disabled:opacity-50'

function Login({ onDone }) {
  const [pw, setPw] = useState('')
  const [err, setErr] = useState('')
  const [busy, setBusy] = useState(false)
  const submit = async (e) => {
    e.preventDefault()
    setBusy(true)
    setErr('')
    try {
      await api.admin.login(pw)
      onDone()
    } catch (e2) {
      setErr(e2.message)
    } finally {
      setBusy(false)
    }
  }
  return (
    <form onSubmit={submit} className="mx-auto mt-10 max-w-sm space-y-4 rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-panel">
      <h1 className="text-xl font-bold text-slate-900 dark:text-white">Admin login</h1>
      <label className="block text-sm">
        <span className="mb-1 block text-slate-600 dark:text-slate-400">Password</span>
        <input type="password" autoComplete="current-password" value={pw} onChange={(e) => setPw(e.target.value)} className={field} autoFocus />
      </label>
      {err && <p role="alert" className="text-sm text-red-500">{err}</p>}
      <button className={btn} disabled={busy || !pw}>{busy ? 'Signing in…' : 'Sign in'}</button>
    </form>
  )
}

function Messages() {
  const { data, error, loading, reload } = useAsync(api.admin.messages, [])
  const remove = async (id) => {
    if (!confirm('Delete this message permanently?')) return
    await api.admin.deleteMessage(id)
    reload()
  }
  if (loading) return <p className="text-sm text-slate-500">Loading…</p>
  if (error) return <p className="text-sm text-red-500">{error.message}</p>
  if (!data.messages.length) return <p className="text-sm text-slate-500">No messages yet.</p>
  return (
    <ul className="space-y-3">
      {data.messages.map((m) => (
        <li key={m.id} className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-panel">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm">
            <span className="font-semibold text-slate-900 dark:text-white">{m.name}</span>
            <a href={`mailto:${m.email}`} className="text-emerald-600 hover:underline dark:text-emerald-400">{m.email}</a>
            <span className="font-mono text-xs text-slate-500">{fmtDate(m.createdAt)}</span>
            <span className="ml-auto flex gap-2">
              <a
                href={`mailto:${m.email}?subject=${encodeURIComponent('Re: your message')}`}
                className="inline-flex items-center gap-1 text-xs font-semibold text-slate-600 hover:text-emerald-600 dark:text-slate-400"
              >
                <Mail className="h-3.5 w-3.5" /> Reply
              </a>
              <button onClick={() => remove(m.id)} className="inline-flex items-center gap-1 text-xs font-semibold text-red-500 hover:underline">
                <Trash2 className="h-3.5 w-3.5" /> Delete
              </button>
            </span>
          </div>
          <p className="mt-2 whitespace-pre-wrap text-sm text-slate-700 dark:text-slate-300">{m.message}</p>
        </li>
      ))}
    </ul>
  )
}

const blank = { title: '', slug: '', summary: '', tags: '', body: '', published: false }

function Posts() {
  const { data, error, loading, reload } = useAsync(api.admin.posts, [])
  const [form, setForm] = useState(null)
  const [msg, setMsg] = useState('')
  const [busy, setBusy] = useState(false)
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.type === 'checkbox' ? e.target.checked : e.target.value })

  const save = async (e) => {
    e.preventDefault()
    setBusy(true)
    setMsg('')
    try {
      await api.admin.savePost({ ...form, tags: form.tags })
      setForm(null)
      reload()
    } catch (e2) {
      setMsg(e2.message)
    } finally {
      setBusy(false)
    }
  }
  const remove = async (p) => {
    if (!confirm(`Delete "${p.title}" permanently?`)) return
    await api.admin.deletePost(p.id)
    reload()
  }

  if (form)
    return (
      <form onSubmit={save} className="space-y-4">
        <label className="block text-sm">
          <span className="mb-1 block text-slate-600 dark:text-slate-400">Title</span>
          <input className={field} value={form.title} onChange={set('title')} maxLength={150} required />
        </label>
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="block text-sm">
            <span className="mb-1 block text-slate-600 dark:text-slate-400">Slug (auto from title if empty)</span>
            <input className={field} value={form.slug} onChange={set('slug')} maxLength={80} />
          </label>
          <label className="block text-sm">
            <span className="mb-1 block text-slate-600 dark:text-slate-400">Tags (comma separated)</span>
            <input className={field} value={form.tags} onChange={set('tags')} />
          </label>
        </div>
        <label className="block text-sm">
          <span className="mb-1 block text-slate-600 dark:text-slate-400">Summary</span>
          <input className={field} value={form.summary} onChange={set('summary')} maxLength={300} />
        </label>
        <label className="block text-sm">
          <span className="mb-1 block text-slate-600 dark:text-slate-400">Body (## headings, - lists, ``` code fences, `code`, **bold**)</span>
          <textarea className={`${field} min-h-72 font-mono`} value={form.body} onChange={set('body')} required />
        </label>
        <label className="flex items-center gap-2 text-sm text-slate-700 dark:text-slate-300">
          <input type="checkbox" checked={form.published} onChange={set('published')} className="accent-emerald-500" /> Published
        </label>
        {msg && <p role="alert" className="text-sm text-red-500">{msg}</p>}
        <div className="flex gap-3">
          <button className={btn} disabled={busy}>{busy ? 'Saving…' : 'Save'}</button>
          <button type="button" onClick={() => setForm(null)} className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700 dark:border-slate-700 dark:text-slate-300">
            Cancel
          </button>
        </div>
      </form>
    )

  return (
    <div>
      <button onClick={() => setForm(blank)} className={btn}>
        <FilePlus2 className="h-4 w-4" /> New write-up
      </button>
      <div className="mt-5">
        {loading && <p className="text-sm text-slate-500">Loading…</p>}
        {error && <p className="text-sm text-red-500">{error.message}</p>}
        {data && !data.posts.length && <p className="text-sm text-slate-500">No write-ups yet.</p>}
        <ul className="space-y-3">
          {data?.posts.map((p) => (
            <li key={p.id} className="flex flex-wrap items-center gap-3 rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-panel">
              <div className="min-w-0 flex-1">
                <p className="truncate font-semibold text-slate-900 dark:text-white">{p.title}</p>
                <p className="font-mono text-xs text-slate-500">
                  /{p.slug} · {p.published ? 'published' : 'draft'} · {fmtDate(p.updatedAt)}
                </p>
              </div>
              <button
                onClick={() => setForm({ ...p, tags: p.tags.join(', ') })}
                className="text-xs font-semibold text-emerald-600 hover:underline dark:text-emerald-400"
              >
                Edit
              </button>
              <button onClick={() => remove(p)} className="text-xs font-semibold text-red-500 hover:underline">
                Delete
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}

export default function Admin() {
  const { data, loading, reload } = useAsync(api.admin.me, [])
  const [tab, setTab] = useState('messages')

  const logout = async () => {
    await api.admin.logout()
    reload()
  }

  return (
    <div className="mx-auto max-w-3xl px-5 pb-24 pt-28 sm:px-8 sm:pt-32">
      <a href="#/" className="inline-flex items-center gap-1.5 text-sm font-medium text-emerald-600 hover:underline dark:text-emerald-400">
        <ArrowLeft className="h-4 w-4" /> Back to site
      </a>
      {loading && <p className="mt-8 text-sm text-slate-500">Loading…</p>}
      {data && !data.admin && <Login onDone={reload} />}
      {data?.admin && (
        <>
          <div className="mt-6 flex items-center justify-between">
            <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Dashboard</h1>
            <button onClick={logout} className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 hover:text-red-500 dark:text-slate-400">
              <LogOut className="h-4 w-4" /> Log out
            </button>
          </div>
          <div className="mt-5 flex gap-2 border-b border-slate-200 dark:border-slate-800">
            {[['messages', 'Messages'], ['posts', 'Write-ups']].map(([k, label]) => (
              <button
                key={k}
                onClick={() => setTab(k)}
                className={`-mb-px border-b-2 px-4 py-2 text-sm font-semibold ${
                  tab === k ? 'border-emerald-500 text-emerald-600 dark:text-emerald-400' : 'border-transparent text-slate-500'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
          <div className="mt-6">{tab === 'messages' ? <Messages /> : <Posts />}</div>
        </>
      )}
    </div>
  )
}
