import { allBlogs, allTranslations, type Blog } from 'contentlayer/generated'
import { allCoreContent, sortPosts } from 'pliny/utils/contentlayer'
import type { Locale } from '@/data/i18n'

const translations = new Map(allTranslations.map((post) => [post.slug, post]))

function translate(post: Blog): Blog {
  const translation = translations.get(post.slug)
  if (!translation) return post
  const { title, summary, body, readingTime, toc, filePath } = translation
  return {
    ...post,
    title,
    summary,
    body,
    readingTime,
    toc,
    filePath,
    structuredData: {
      ...post.structuredData,
      headline: title,
      description: summary,
      inLanguage: 'zh-CN',
      url: post.structuredData.url.replace('/blog/', '/zh-CN/blog/'),
    },
  }
}

function collection(blogs: Blog[]) {
  const posts = allCoreContent(sortPosts(blogs))
  return {
    blogs,
    currentPosts: posts.filter((post) => !post.archived),
    archivedPosts: posts.filter((post) => post.archived),
  }
}

const collections = { en: collection(allBlogs), 'zh-CN': collection(allBlogs.map(translate)) }
export const postsFor = (lang: Locale) => collections[lang]
export const { currentPosts } = collections.en
