import { useEffect } from 'react'
import { ArrowLeft } from 'lucide-react'
import { api } from '../lib/api'
import { useAsync } from '../lib/hooks'
import Markdown from './Markdown'
import { Tag } from './ui'
import { fmtDate } from './Writing'

export default function PostPage({ slug }) {
  const { data, error, loading } = useAsync(() => api.post(slug), [slug])
  const post = data?.post

  useEffect(() => {
    if (!post) return
    const prev = document.title
    document.title = `${post.title} | Farhan Labib`
    return () => {
      document.title = prev
    }
  }, [post])

  return (
    <article className="mx-auto max-w-2xl px-5 pb-24 pt-28 sm:px-8 sm:pt-32">
      <a href="#writing" className="inline-flex items-center gap-1.5 text-sm font-medium text-emerald-600 hover:underline dark:text-emerald-400">
        <ArrowLeft className="h-4 w-4" /> Back to site
      </a>
      {loading && <p className="mt-10 text-sm text-slate-500">Loading…</p>}
      {error && (
        <p className="mt-10 text-slate-600 dark:text-slate-400">
          {error.status === 404 ? 'That write-up does not exist (or is not published).' : 'Could not load this write-up.'}
        </p>
      )}
      {post && (
        <>
          <p className="mt-8 font-mono text-xs text-slate-500">{fmtDate(post.createdAt)}</p>
          <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl dark:text-white">{post.title}</h1>
          <div className="mt-4 flex flex-wrap gap-2">
            {post.tags.map((t) => (
              <Tag key={t}>{t}</Tag>
            ))}
          </div>
          <div className="mt-10">
            <Markdown source={post.body} />
          </div>
        </>
      )}
    </article>
  )
}
