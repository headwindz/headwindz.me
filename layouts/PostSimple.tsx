import { messages, type Locale } from '@/data/i18n'
import { ReactNode } from 'react'
import { formatDate } from 'pliny/utils/formatDate'
import { CoreContent } from 'pliny/utils/contentlayer'
import type { Blog } from 'contentlayer/generated'
import Comments from '@/components/Comments'
import Link from '@/components/Link'
import Tag from '@/components/Tag'
import ArticleToc from '@/components/ArticleToc'
import siteMetadata from '@/data/siteMetadata'
import { ArrowLeft, ArrowRight } from 'lucide-react'

interface LayoutProps {
  lang: Locale
  content: CoreContent<Blog>
  children: ReactNode
  next?: { path: string; title: string }
  prev?: { path: string; title: string }
}

export default function PostLayout({ lang, content, next, prev, children }: LayoutProps) {
  const { path, slug, date, updatedAt, title, tags, readingTime, toc } = content
  const t = messages(lang)
  const basePath = path.split('/')[0]
  return (
    <>
      <article className="journal-article">
        <header className="article-masthead">
          <div className="article-topline">
            <Link href={`/${basePath}`}>
              <ArrowLeft size={16} aria-hidden="true" /> {t.posts.back}
            </Link>
            <time dateTime={date}>{formatDate(date, t.dateLocale)}</time>
          </div>
          <h1>{title}</h1>
          <div className="article-provenance">
            <Link href={'/about'}>{siteMetadata.author}</Link>
            <span>{t.posts.duration(readingTime)}</span>
            {updatedAt && (
              <span>
                {t.posts.updated}{' '}
                <time dateTime={updatedAt}>{formatDate(updatedAt, t.dateLocale)}</time>
              </span>
            )}
            {tags?.length > 0 && (
              <div className="flex flex-wrap gap-y-1">
                {tags?.map((tag) => (
                  <Tag key={tag} text={tag} />
                ))}
              </div>
            )}
          </div>
        </header>
        <div className="article-reading-layout">
          <ArticleToc key={slug} headings={toc} />
          <div id="post-body" className="article-body prose dark:prose-invert">
            {children}
          </div>
        </div>
        {siteMetadata.comments && (
          <div className="py-8 text-center" id="comment">
            <Comments slug={slug} />
          </div>
        )}
        <footer className="article-pagination">
          {prev && (
            <Link href={`/${prev.path}`}>
              <span>
                <ArrowLeft size={16} aria-hidden="true" /> {t.posts.prevPost}
              </span>
              <strong>{prev.title}</strong>
            </Link>
          )}
          {next && (
            <Link href={`/${next.path}`}>
              <span>
                {t.posts.nextPost} <ArrowRight size={16} aria-hidden="true" />
              </span>
              <strong>{next.title}</strong>
            </Link>
          )}
        </footer>
      </article>
    </>
  )
}
