import { locales, localized } from '@/data/i18n'
import type { MetadataRoute } from 'next'
import { allBlogs } from 'contentlayer/generated'
import siteMetadata from '@/data/siteMetadata'
import { aiLibraryPath, aiMapPath } from '../lib/ai-resources'

export const dynamic = 'force-static'

export default function sitemap(): MetadataRoute.Sitemap {
  const { siteUrl } = siteMetadata
  const pages = ['/', '/blog', '/blog/archive', '/projects', '/tags', aiLibraryPath, aiMapPath]

  return locales.flatMap((lang) => [
    ...pages.map((path) => ({ url: `${siteUrl}${localized(path, lang)}` })),
    ...allBlogs
      .filter((post) => !post.draft)
      .map((post) => ({
        url: `${siteUrl}${localized('/' + post.path, lang)}`,
        lastModified: post.updatedAt || post.lastmod || post.date,
      })),
  ])
}
