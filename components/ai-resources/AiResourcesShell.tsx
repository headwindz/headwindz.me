import { Instrument_Serif } from 'next/font/google'
import type { ReactNode } from 'react'
import Link from '@/components/Link'
import { aiCopy, aiLibraryPath, aiMapPath } from '../../lib/ai-resources'
import { genPageMetadata } from 'app/seo'

const instrumentSerif = Instrument_Serif({
  weight: '400',
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-ai-serif',
})

type ResourceView = 'library' | 'map'

export function aiResourcesMetadata(view: ResourceView) {
  const path = view === 'library' ? aiLibraryPath : aiMapPath
  return genPageMetadata({
    title: view === 'library' ? aiCopy.brand : aiCopy.mapTitle,
    description: 'Curated resources for understanding AI and building with language models.',
    alternates: { canonical: path },
  })
}

export default function AiResourcesShell({
  view,
  children,
}: {
  view: ResourceView | 'tutorial'
  children: ReactNode
}) {
  const t = aiCopy
  return (
    <article className={`ai-resources ${instrumentSerif.variable}`} data-view={view}>
      <div className="masthead">
        <span className="map-home">{t.brand}</span>
        <nav aria-label={t.navigation}>
          <Link href={aiMapPath} aria-current={view === 'map' ? 'page' : undefined}>
            {t.map}
          </Link>
          <Link href={aiLibraryPath} aria-current={view === 'library' ? 'page' : undefined}>
            {t.library}
          </Link>
        </nav>
      </div>
      {children}
    </article>
  )
}
