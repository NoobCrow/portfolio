import { useEffect } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/Skills'
import Experience from './components/Experience'
import Projects from './components/Projects'
import AILab from './components/AILab'
import Certificates from './components/Certificates'
import Testimonials from './components/Testimonials'
import GitHubLive from './components/GitHubLive'
import SecurityLab from './components/SecurityLab'
import Achievements from './components/Achievements'
import Writing from './components/Writing'
import Contact from './components/Contact'
import PostPage from './components/PostPage'
import Admin from './components/Admin'
import { api } from './lib/api'
import { useAsync, useHash } from './lib/hooks'

function parseRoute(hash) {
  const post = hash.match(/^#\/post\/([\w-]+)$/)
  if (post) return { name: 'post', slug: post[1] }
  if (hash === '#/admin') return { name: 'admin' }
  return { name: 'home' }
}

export default function App() {
  const hash = useHash()
  const route = parseRoute(hash)
  const { data } = useAsync(api.posts, [])
  const posts = data?.posts || []
  const key = route.name + (route.slug || '')

  // On route change: top for sub-pages; on the home page jump to the #anchor if there is one.
  useEffect(() => {
    if (route.name !== 'home') {
      window.scrollTo(0, 0)
      return undefined
    }
    const id = hash.startsWith('#/') ? '' : hash.slice(1)
    if (!id) return
    const t = setTimeout(() => document.getElementById(id)?.scrollIntoView({ behavior: 'instant' }), 50)
    return () => clearTimeout(t)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key])

  return (
    <>
      <Navbar home={route.name === 'home'} />
      <main>
        {route.name === 'post' && <PostPage slug={route.slug} />}
        {route.name === 'admin' && <Admin />}
        {route.name === 'home' && (
          <>
            <Hero />
            <About />
            <Skills />
            <Experience />
            <Projects />
            <AILab />
            <GitHubLive />
            <SecurityLab />
            <Achievements />
            <Certificates />
            <Testimonials />
            <Writing posts={posts} />
            <Contact />
          </>
        )}
      </main>
    </>
  )
}
