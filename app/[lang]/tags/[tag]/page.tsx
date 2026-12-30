import { slug } from 'github-slugger'
import { alternates, messages, type Locale } from '@/data/i18n'
import { postsFor } from 'lib/blog'
import siteMetadata from '@/data/siteMetadata'
import ListLayout from '@/layouts/ListLayoutWithTags'
import tagData from 'app/tag-data.json'
import { genPageMetadata } from 'app/seo'
import { Metadata } from 'next'

const POSTS_PER_PAGE = 5

export async function generateMetadata(props: {
  params: Promise<{ lang: Locale; tag: string }>
}): Promise<Metadata> {
  const params = await props.params
  const tag = decodeURI(params.tag)
  return genPageMetadata({
    title: tag,
    lang: params.lang,
    description:
      params.lang === 'zh-CN'
        ? messages(params.lang).posts.tagged(tag, (tagData as Record<string, number>)[tag] ?? 0)
        : `${siteMetadata.title} ${tag} tagged content`,
    alternates: {
      ...alternates(`/tags/${tag}`, params.lang),
      types: {
        'application/rss+xml': `${process.env.BASE_PATH || ''}/tags/${tag}/feed.xml`,
      },
    },
  })
}

export const generateStaticParams = async () => {
  const tagCounts = tagData as Record<string, number>
  const tagKeys = Object.keys(tagCounts)
  return tagKeys.map((tag) => ({
    tag: encodeURI(tag),
  }))
}

export default async function TagPage(props: { params: Promise<{ lang: Locale; tag: string }> }) {
  const params = await props.params
  const tag = decodeURI(params.tag)
  const title = tag[0].toUpperCase() + tag.split(' ').join('-').slice(1)
  const filteredPosts = postsFor(params.lang).currentPosts.filter((post) =>
    post.tags.some((topic) => slug(topic) === tag)
  )
  const totalPages = Math.ceil(filteredPosts.length / POSTS_PER_PAGE)
  const initialDisplayPosts = filteredPosts.slice(0, POSTS_PER_PAGE)
  const pagination = {
    currentPage: 1,
    totalPages: totalPages,
  }

  return (
    <ListLayout
      posts={filteredPosts}
      initialDisplayPosts={initialDisplayPosts}
      pagination={pagination}
      title={title}
    />
  )
}
