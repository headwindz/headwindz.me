import { messages, alternates, type LocalePage } from '@/data/i18n'
import { postsFor } from 'lib/blog'
import { genPageMetadata } from 'app/seo'
import ListLayout from '@/layouts/ListLayoutWithTags'

const POSTS_PER_PAGE = 6

export async function generateMetadata({ params }: LocalePage) {
  const { lang } = await params
  return genPageMetadata({
    title: messages(lang).nav.blog,
    alternates: alternates('/blog', lang),
    lang,
  })
}

export default async function Page({ params }: LocalePage) {
  const { lang } = await params
  const t = messages(lang)
  const { currentPosts: posts } = postsFor(lang)
  const pageNumber = 1
  const totalPages = Math.ceil(posts.length / POSTS_PER_PAGE)
  const initialDisplayPosts = posts.slice(0, POSTS_PER_PAGE * pageNumber)
  const pagination = {
    currentPage: pageNumber,
    totalPages: totalPages,
  }

  return (
    <ListLayout
      posts={posts}
      initialDisplayPosts={initialDisplayPosts}
      pagination={pagination}
      title={t.posts.heading}
    />
  )
}
