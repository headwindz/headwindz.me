import Link from '@/components/Link'
import ArticlePreview from '@/components/ArticlePreview'
import HomeProjects from '@/components/HomeProjects'
import siteMetadata from '@/data/siteMetadata'
import { formatDate } from 'pliny/utils/formatDate'
import NewsletterForm from 'pliny/ui/NewsletterForm'
import { MDXLayoutRenderer } from 'pliny/mdx-components'
import { allCoreContent, coreContent, sortPosts } from 'pliny/utils/contentlayer'
import { allAuthors, allBlogs } from 'contentlayer/generated'
import AuthorLayout from '@/layouts/AuthorLayout'
import { ArrowUpRight } from 'lucide-react'

export default function Page() {
  const author = allAuthors.find((entry) => entry.slug === 'default')!
  const featuredPosts = allCoreContent(sortPosts(allBlogs)).filter((post) => post.featured)
  return (
    <>
      <AuthorLayout content={coreContent(author)}>
        <MDXLayoutRenderer code={author.body.code} />
      </AuthorLayout>
      <section id="latest-writing" className="journal-latest writing-collection">
        <div className="section-heading">
          <h2>Posts</h2>
          <Link href={'/blog'}>
            All posts <ArrowUpRight size={16} aria-hidden="true" />
          </Link>
        </div>
        <ul className="writing-list">
          {featuredPosts.map((post) => (
            <li key={post.slug}>
              <article>
                <div className="writing-copy">
                  <div className="writing-copy-heading">
                    <div className="article-row-meta">
                      <time dateTime={post.date}>{formatDate(post.date, siteMetadata.locale)}</time>
                    </div>
                    <span className="writing-read-link" aria-hidden="true">
                      <ArrowUpRight size={20} />
                    </span>
                  </div>
                  <h3>
                    <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                  </h3>
                  <p className="article-summary">{post.summary}</p>
                </div>
                <ArticlePreview post={post} />
              </article>
            </li>
          ))}
        </ul>
        {featuredPosts.length === 0 && <p className="py-8">No featured posts.</p>}
      </section>
      <HomeProjects />
      {siteMetadata.newsletter?.provider && (
        <div className="py-8">
          <NewsletterForm />
        </div>
      )}
    </>
  )
}
