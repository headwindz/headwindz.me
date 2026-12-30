'use client'

import { Dialog, DialogPanel, DialogTitle } from '@headlessui/react'
import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'
import { useRouter } from 'next/navigation'
import { localized } from '@/data/i18n'
import { chineseSearch as t } from '@/data/i18n/search'

type Post = { path: string; title: string; summary?: string; tags?: string[]; date: string }
const SearchContext = createContext<() => void>(() => {})

export function ChineseSearchButton(props: React.ButtonHTMLAttributes<HTMLButtonElement>) {
  const open = useContext(SearchContext)
  return <button {...props} onClick={open} />
}

export default function ChineseSearch({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false)
  const [query, setQuery] = useState('')
  const [posts, setPosts] = useState<Post[] | null>(null)
  const [error, setError] = useState(false)
  const [selected, setSelected] = useState(0)
  const router = useRouter()
  useEffect(() => {
    const handleKey = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault()
        setOpen((value) => !value)
      }
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [])
  useEffect(() => {
    if (!open || posts) return
    const controller = new AbortController()
    setError(false)
    fetch(`${process.env.BASE_PATH || ''}/zh-CN/search.json`, { signal: controller.signal })
      .then((response) => {
        if (!response.ok) throw new Error('Search unavailable')
        return response.json()
      })
      .then((data: Post[]) => setPosts(data))
      .catch((error) => {
        if (error.name !== 'AbortError') setError(true)
      })
    return () => controller.abort()
  }, [open, posts])
  const results = (posts || []).filter((post) =>
    `${post.title} ${post.summary || ''} ${(post.tags || []).join(' ')}`
      .toLowerCase()
      .includes(query.trim().toLowerCase())
  )
  const visit = (post: Post) => {
    setOpen(false)
    router.push(localized(`/${post.path}`, 'zh-CN'))
  }
  return (
    <SearchContext.Provider
      value={() => {
        setQuery('')
        setSelected(0)
        setOpen(true)
      }}
    >
      {children}
      <Dialog open={open} onClose={() => setOpen(false)} className="relative z-80">
        <div className="fixed inset-0 bg-black/40" aria-hidden="true" />
        <div className="fixed inset-0 flex items-start justify-center overflow-y-auto px-4 pt-[15vh] pb-8">
          <DialogPanel className="w-full max-w-xl rounded-xl border border-(--journal-rule) bg-(--journal-paper) p-4 text-(--journal-ink)">
            <div className="mb-4 flex items-center justify-between gap-4">
              <DialogTitle>{t.title}</DialogTitle>
              <button className="min-h-11 px-2" onClick={() => setOpen(false)}>
                {t.close}
              </button>
            </div>
            <input
              data-autofocus
              aria-label={t.title}
              placeholder={t.placeholder}
              className="w-full rounded-md border bg-transparent px-3 py-3"
              value={query}
              onChange={(event) => {
                setQuery(event.target.value)
                setSelected(0)
              }}
              onKeyDown={(event) => {
                if (event.nativeEvent.isComposing || !results.length) return
                if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
                  event.preventDefault()
                  const next =
                    (selected + (event.key === 'ArrowDown' ? 1 : -1) + results.length) %
                    results.length
                  setSelected(next)
                  document.getElementById(`zh-search-${next}`)?.scrollIntoView({ block: 'nearest' })
                }
                if (event.key === 'Enter') {
                  event.preventDefault()
                  visit(results[selected] || results[0])
                }
              }}
            />
            <div className="sr-only" role="status">
              {t.count(results.length)}
            </div>
            {error ? (
              <p role="alert" className="py-6">
                {t.error}
              </p>
            ) : !posts ? (
              <p role="status" className="py-6">
                {t.loading}
              </p>
            ) : !results.length ? (
              <p role="status" className="py-6">
                {t.empty}
              </p>
            ) : (
              <ul className="mt-4 max-h-[45vh] overflow-y-auto">
                {results.map((post, index) => (
                  <li key={post.path}>
                    <button
                      id={`zh-search-${index}`}
                      className="w-full rounded-md p-3 text-left hover:bg-(--journal-card) data-[selected=true]:bg-(--journal-card)"
                      data-selected={index === selected}
                      onClick={() => visit(post)}
                    >
                      <time className="block text-xs">
                        {new Date(post.date).toLocaleDateString('zh-CN')}
                      </time>
                      {post.title}
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </DialogPanel>
        </div>
      </Dialog>
    </SearchContext.Provider>
  )
}
