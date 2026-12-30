import { messages, type Locale } from '@/data/i18n'
import { Metadata } from 'next'
import siteMetadata from '@/data/siteMetadata'

export const siteAlternates = {
  canonical: './',
  types: { 'application/rss+xml': `${process.env.BASE_PATH || ''}/feed.xml` },
}

type PageSEOProps = Omit<Metadata, 'title' | 'description'> & {
  title: string
  description?: string
  lang?: Locale
  image?: string
}

export function genPageMetadata({
  title,
  description,
  lang = 'en',
  image,
  alternates,
  ...rest
}: PageSEOProps): Metadata {
  return {
    title,
    description:
      description || (lang === 'en' ? siteMetadata.description : messages(lang).description),
    alternates: { ...siteAlternates, ...alternates },
    openGraph: {
      title: `${title} | ${siteMetadata.title}`,
      description:
        description || (lang === 'en' ? siteMetadata.description : messages(lang).description),
      url: './',
      siteName: siteMetadata.title,
      images: image ? [image] : [siteMetadata.socialBanner],
      locale: lang === 'en' ? 'en_US' : 'zh_CN',
      type: 'website',
    },
    twitter: {
      title: `${title} | ${siteMetadata.title}`,
      card: 'summary_large_image',
      images: image ? [image] : [siteMetadata.socialBanner],
    },
    ...rest,
  }
}
