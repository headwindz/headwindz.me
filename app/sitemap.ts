import type { MetadataRoute } from 'next'
import { allBlogs } from 'contentlayer/generated'
import siteMetadata from '@/data/siteMetadata'
import { aiLibraryPath, aiMapPath, retrievalTutorial } from '../lib/ai-resources'

export const dynamic = 'force-static'

export default function sitemap(): MetadataRoute.Sitemap {
  const { siteUrl } = siteMetadata
  const pages = [
    '/',
    '/blog',
    '/projects',
    '/tags',
    aiLibraryPath,
    aiMapPath,
    retrievalTutorial.path,
  ]

  return [
    ...pages.map((path) => ({ url: `${siteUrl}${path}` })),
    ...allBlogs
      .filter((post) => !post.draft)
      .map((post) => ({
        url: `${siteUrl}/${post.path}`,
        lastModified: post.lastmod || post.date,
      })),
  ]
}
