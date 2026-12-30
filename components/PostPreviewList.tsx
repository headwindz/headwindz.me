'use client'
import HotBadge from '@/components/HotBadge'
import { formatDate } from 'pliny/utils/formatDate'
import { CoreContent } from 'pliny/utils/contentlayer'
import type { Blog } from 'contentlayer/generated'
import Link from '@/components/Link'
import Tag from '@/components/Tag'
import { useMessages } from './LocaleProvider'

type PostPreviewListProps = {
  posts: CoreContent<Blog>[]
  heading?: 'h2' | 'h3'
  children?: React.ReactNode
}

export default function PostPreviewList({
  posts,
  heading: Heading = 'h2',
  children,
}: PostPreviewListProps) {
  const t = useMessages()
  return (
    <div className="journal-archive">
      <div className="min-w-0 flex-1">
        <ul className="divide-y divide-gray-200 dark:divide-gray-800">
          {posts.map((post) => {
            const { path, date, title, summary, tags } = post
            return (
              <li key={path} className="py-8 first:pt-0">
                <article className="flex flex-col gap-1.5">
                  <dl>
                    <dt className="sr-only">{t.posts.published}</dt>
                    <dd className="flex flex-wrap items-center gap-3 text-base leading-6 font-medium text-gray-500 dark:text-gray-400">
                      <time dateTime={date} suppressHydrationWarning>
                        {formatDate(date, t.dateLocale)}
                      </time>
                      {post.hot && <HotBadge />}
                    </dd>
                  </dl>
                  <div className="space-y-2">
                    <div>
                      <Heading className="archive-post-title">
                        <Link href={`/${path}`} className="text-gray-900 dark:text-gray-100">
                          {title}
                        </Link>
                      </Heading>
                      {tags?.length > 0 && (
                        <div className="mt-2 flex flex-wrap gap-y-1">
                          {tags?.map((tag) => (
                            <Tag key={tag} text={tag} />
                          ))}
                        </div>
                      )}
                    </div>
                    <div className="prose max-w-none text-gray-500 dark:text-gray-400">
                      {summary}
                    </div>
                  </div>
                </article>
              </li>
            )
          })}
        </ul>
        {children}
      </div>
    </div>
  )
}
