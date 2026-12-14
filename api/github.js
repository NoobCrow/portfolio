import { handle, httpError, send } from './_lib/http.js'

const USER = process.env.GITHUB_USER || 'NoobCrow'

async function gh(path) {
  const headers = { Accept: 'application/vnd.github+json', 'User-Agent': 'portfolio-site' }
  if (process.env.GITHUB_TOKEN) headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`
  const r = await fetch(`https://api.github.com${path}`, { headers })
  if (!r.ok) throw httpError(502, `GitHub API responded ${r.status}`)
  return r.json()
}

function describeEvent(e) {
  const repo = e.repo?.name?.replace(`${USER}/`, '') || ''
  const p = e.payload || {}
  switch (e.type) {
    case 'PushEvent': {
      const last = p.commits?.[p.commits.length - 1]
      return { kind: 'push', repo, text: last?.message?.split('\n')[0] || 'Pushed commits' }
    }
    case 'CreateEvent':
      return { kind: 'create', repo, text: `Created ${p.ref_type}${p.ref ? ` ${p.ref}` : ''}` }
    case 'PullRequestEvent':
      return { kind: 'pr', repo, text: `${p.action} pull request` }
    case 'IssuesEvent':
      return { kind: 'issue', repo, text: `${p.action} an issue` }
    case 'ForkEvent':
      return { kind: 'fork', repo, text: 'Forked a repository' }
    case 'WatchEvent':
      return { kind: 'star', repo, text: 'Starred a repository' }
    default:
      return null
  }
}

export default handle(async (req, res) => {
  if (req.method !== 'GET') throw httpError(405, 'Method not allowed')

  const [user, repos, events] = await Promise.all([
    gh(`/users/${USER}`),
    gh(`/users/${USER}/repos?per_page=100&sort=pushed`),
    gh(`/users/${USER}/events/public?per_page=40`).catch(() => []),
  ])

  const languages = {}
  for (const r of repos) if (r.language) languages[r.language] = (languages[r.language] || 0) + 1

  const data = {
    user: {
      login: user.login,
      name: user.name,
      bio: user.bio,
      url: user.html_url,
      publicRepos: user.public_repos,
      followers: user.followers,
      following: user.following,
    },
    stars: repos.reduce((n, r) => n + (r.stargazers_count || 0), 0),
    languages: Object.entries(languages)
      .map(([name, count]) => ({ name, count }))
      .sort((a, b) => b.count - a.count),
    repos: repos.map((r) => ({
      name: r.name,
      description: r.description,
      url: r.html_url,
      homepage: r.homepage || null,
      language: r.language,
      stars: r.stargazers_count,
      fork: r.fork,
      pushedAt: r.pushed_at,
    })),
    activity: events
      .map((e) => {
        const d = describeEvent(e)
        return d ? { ...d, at: e.created_at } : null
      })
      .filter(Boolean)
      .slice(0, 8),
  }

  send(res, 200, data, {
    'Cache-Control': 'public, s-maxage=600, stale-while-revalidate=3600',
  })
})
