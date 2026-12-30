import { messages, alternates, type LocalePage } from '@/data/i18n'
import HomeCommand from '@/components/HomeCommand'
import Link from '@/components/Link'
import { slug } from 'github-slugger'
import tagData from 'app/tag-data.json'
import { genPageMetadata } from 'app/seo'

export async function generateMetadata({ params }: LocalePage) {
  const { lang } = await params
  return genPageMetadata({
    title: messages(lang).nav.tags,
    alternates: alternates('/tags', lang),
    lang,
  })
}

export default async function Page({ params }: LocalePage) {
  const { lang } = await params
  const t = messages(lang)
  const tagCounts = tagData as Record<string, number>
  const tagKeys = Object.keys(tagCounts)
  const sortedTags = tagKeys.sort((a, b) => tagCounts[b] - tagCounts[a])
  return (
    <div className="notebook-tags pt-4">
      <h1 className="journal-page-title border-b border-gray-200 pb-3 dark:border-gray-700">
        {t.nav.tags}
      </h1>
      <div className="flex flex-wrap gap-2 pt-4">
        {tagKeys.length === 0 && (
          <p className="text-gray-600 dark:text-gray-400">{t.posts.noTags}</p>
        )}
        {sortedTags.map((t) => (
          <Link
            key={t}
            href={`/tags/${slug(t)}`}
            className="hover:border-primary-500 hover:text-primary-600 dark:hover:text-primary-400 inline-flex min-h-11 items-center gap-2 rounded-md border border-gray-200 px-3 py-2 text-sm font-medium text-gray-700 transition-colors dark:border-gray-800 dark:text-gray-200"
            aria-label={messages(lang).posts.tagged(t, tagCounts[t])}
          >
            {t.split(' ').join('-')}
            <span className="text-gray-500 tabular-nums dark:text-gray-400">{tagCounts[t]}</span>
          </Link>
        ))}
      </div>
      <HomeCommand />
    </div>
  )
}
