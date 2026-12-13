import PostPreviewList from '@/components/PostPreviewList'
import { genPageMetadata } from 'app/seo'
import { archivedPosts } from 'lib/blog'

export const metadata = genPageMetadata({ title: 'Blog archive' })

export default function ArchivePage() {
  const years = new Map<string, typeof archivedPosts>()
  for (const post of archivedPosts) {
    const year = post.date.slice(0, 4)
    if (!years.has(year)) years.set(year, [])
    years.get(year)!.push(post)
  }

  return (
    <div className="space-y-8 py-3">
      <h1 className="journal-page-title">Archive</h1>
      {!years.size && <p>No posts have been archived yet.</p>}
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
