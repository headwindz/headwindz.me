'use client'

import { localized, unlocalized } from '@/data/i18n'
import { useLocale, useMessages } from '@/components/LocaleProvider'
import PostPreviewList from '@/components/PostPreviewList'
import HomeCommand from '@/components/HomeCommand'
import { usePathname, useRouter } from 'next/navigation'
import { slug } from 'github-slugger'
import { CoreContent } from 'pliny/utils/contentlayer'
import type { Blog } from 'contentlayer/generated'
import Link from '@/components/Link'
import tagData from 'app/tag-data.json'

interface PaginationProps {
  totalPages: number
  currentPage: number
}
interface ListLayoutProps {
  posts: CoreContent<Blog>[]
  title: string
  initialDisplayPosts?: CoreContent<Blog>[]
  pagination?: PaginationProps
}

function Pagination({ totalPages, currentPage }: PaginationProps) {
  const pathname = unlocalized(usePathname())
  const t = useMessages().posts
  const basePath = pathname
    .replace(/^\//, '') // Remove leading slash
    .replace(/\/page\/\d+\/?$/, '') // Remove any trailing /page
    .replace(/\/$/, '') // Remove trailing slash
  const prevPage = currentPage - 1 > 0
  const nextPage = currentPage + 1 <= totalPages

  return (
    <nav
      aria-label={t.pages}
      className="flex items-center justify-between border-t border-gray-200 py-2 dark:border-gray-800"
    >
      {!prevPage && (
        <button className="min-h-11 cursor-auto disabled:opacity-50" disabled={!prevPage}>
          {t.previous}
        </button>
      )}
      {prevPage && (
        <Link
          href={currentPage - 1 === 1 ? `/${basePath}/` : `/${basePath}/page/${currentPage - 1}`}
          className="inline-flex min-h-11 items-center"
          rel="prev"
        >
          {t.previous}
        </Link>
      )}
      <span>{t.page(currentPage, totalPages)}</span>
      {!nextPage && (
        <button className="min-h-11 cursor-auto disabled:opacity-50" disabled={!nextPage}>
          {t.next}
        </button>
      )}
      {nextPage && (
        <Link href={`/${basePath}/page/${currentPage + 1}`} rel="next">
          {t.next}
        </Link>
      )}
    </nav>
  )
}

export default function ListLayoutWithTags({
  posts,
  title,
  initialDisplayPosts = [],
  pagination,
}: ListLayoutProps) {
  const pathname = unlocalized(usePathname())
  const t = useMessages().posts
  const lang = useLocale()
  const router = useRouter()
  const tagCounts = tagData as Record<string, number>
  const tagKeys = Object.keys(tagCounts)
  const sortedTags = tagKeys.sort((a, b) => tagCounts[b] - tagCounts[a])

  const displayPosts = initialDisplayPosts.length > 0 ? initialDisplayPosts : posts

  return (
    <>
      <div>
        <div className="archive-heading">
          <h1 className="journal-page-title">{title}</h1>
          <label className="topic-picker">
            <span>{t.topic}</span>
            <select
              aria-label={t.browse}
              value={pathname.split('/tags/')[1]?.split('/')[0] || ''}
              onChange={(event) =>
                router.push(
                  localized(event.target.value ? `/tags/${event.target.value}` : '/blog', lang)
                )
              }
            >
              <option value="">{t.all}</option>
              {sortedTags.map((tag) => (
                <option key={tag} value={slug(tag)}>
                  {tag} ({tagCounts[tag]})
                </option>
              ))}
            </select>
          </label>
        </div>
        <PostPreviewList posts={displayPosts}>
          {pagination && pagination.totalPages > 1 && (
            <Pagination currentPage={pagination.currentPage} totalPages={pagination.totalPages} />
          )}
          <HomeCommand />
        </PostPreviewList>
      </div>
    </>
  )
}
