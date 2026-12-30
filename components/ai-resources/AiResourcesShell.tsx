import type { ReactNode } from 'react'
import { BookOpen, Network } from 'lucide-react'
import Link from '@/components/Link'
import { resourceMessages } from '@/data/i18n/resources'
import { alternates, type Locale } from '@/data/i18n'
import { aiLibraryPath, aiMapPath } from '../../lib/ai-resources'
import { genPageMetadata } from 'app/seo'

type ResourceView = 'library' | 'map'

const views = [
  { key: 'library', path: aiLibraryPath, Icon: BookOpen },
  { key: 'map', path: aiMapPath, Icon: Network },
] as const

export function aiResourcesMetadata(view: ResourceView, lang: Locale) {
  const aiCopy = resourceMessages(lang)
  return genPageMetadata({
    title: view === 'library' ? aiCopy.brand : aiCopy.map,
    lang,
    description: aiCopy.about,
    alternates: alternates(view === 'library' ? aiLibraryPath : aiMapPath, lang),
  })
}

export default function AiResourcesShell({
  lang,
  view,
  children,
}: {
  lang: Locale
  view: ResourceView
  children: ReactNode
}) {
  const aiCopy = resourceMessages(lang)
  const library = view === 'library'
  return (
    <article className="ai-resources rounded-2xl border border-[var(--journal-rule)] bg-[var(--journal-paper)] text-[var(--journal-ink)] [&_:focus-visible]:outline-2 [&_:focus-visible]:outline-offset-2 [&_:focus-visible]:outline-[var(--journal-accent)] [&_[hidden]]:hidden! [&_button]:cursor-pointer">
      <header className="overflow-hidden rounded-t-[inherit] bg-[var(--journal-card)]">
        <nav
          aria-label={aiCopy.navigation}
          className="flex min-h-16 items-center justify-between gap-2 border-b border-[var(--journal-rule)] px-4 sm:px-8"
        >
          <div className="flex items-center gap-2 text-sm font-semibold">
            <Network
              size={18}
              className="hidden text-[var(--journal-accent)] min-[380px]:block"
              aria-hidden="true"
            />
            {library ? <h1>{aiCopy.brand}</h1> : <span>{aiCopy.brand}</span>}
          </div>
          <div className="flex gap-1">
            {views.map(({ key, path, Icon }) => (
              <Link
                key={key}
                href={path}
                aria-current={view === key ? 'page' : undefined}
                className="inline-flex min-h-11 items-center gap-2 rounded-md px-2.5 text-sm font-medium text-[var(--journal-muted)] hover:bg-[var(--notebook-note)] aria-[current=page]:bg-[var(--notebook-mark)] aria-[current=page]:text-[var(--journal-ink)] sm:px-4"
              >
                <Icon size={15} className="hidden sm:block" aria-hidden="true" />
                {aiCopy[key]}
              </Link>
            ))}
          </div>
        </nav>
        {!library && (
          <div className="border-b border-[var(--journal-rule)] px-5 py-6 sm:px-8 sm:py-8">
            <h1 className="text-[clamp(2rem,5vw,3.5rem)] leading-tight font-semibold tracking-tight">
              {aiCopy.title}
            </h1>
            <p className="mt-2 max-w-[65ch] text-sm leading-relaxed text-[var(--journal-muted)] sm:text-base">
              {aiCopy.subtitle}
            </p>
          </div>
        )}
      </header>
      {children}
    </article>
  )
}
