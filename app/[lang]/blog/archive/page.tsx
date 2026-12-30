import { messages, alternates, type LocalePage } from '@/data/i18n'
import PostPreviewList from '@/components/PostPreviewList'
import { genPageMetadata } from 'app/seo'
import { postsFor } from 'lib/blog'

export async function generateMetadata({ params }: LocalePage) {
  const { lang } = await params
  return genPageMetadata({
    title: messages(lang).nav.archive,
    alternates: alternates('/blog/archive', lang),
    lang,
  })
}

export default async function Page({ params }: LocalePage) {
  const { lang } = await params
  const t = messages(lang)
  const { archivedPosts } = postsFor(lang)
  const years = new Map<string, typeof archivedPosts>()
  for (const post of archivedPosts) {
    const year = post.date.slice(0, 4)
    if (!years.has(year)) years.set(year, [])
    years.get(year)!.push(post)
  }

  return (
    <div className="space-y-8 py-3">
      <h1 className="journal-page-title">{t.nav.archive}</h1>
      {!years.size && <p>{t.posts.archive}</p>}
      {Array.from(years, ([year, posts]) => (
        <section
          key={year}
          className="grid gap-3 border-t border-(--journal-rule) py-5 sm:grid-cols-[7rem_1fr]"
        >
          <h2 className="font-serif text-3xl">{year}</h2>
          <PostPreviewList posts={posts} heading="h3" />
        </section>
      ))}
    </div>
  )
}
