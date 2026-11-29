import { Metadata } from 'next'
import siteMetadata from '@/data/siteMetadata'

export const siteAlternates = {
  canonical: './',
  types: { 'application/rss+xml': `${process.env.BASE_PATH || ''}/feed.xml` },
}

type PageSEOProps = Omit<Metadata, 'title' | 'description'> & {
  title: string
  description?: string
  image?: string
}

export function genPageMetadata({
  title,
  description,
  image,
  alternates,
  ...rest
}: PageSEOProps): Metadata {
  return {
    title,
    description: description || siteMetadata.description,
    alternates: { ...siteAlternates, ...alternates },
    openGraph: {
      title: `${title} | ${siteMetadata.title}`,
      description: description || siteMetadata.description,
      url: './',
      siteName: siteMetadata.title,
      images: image ? [image] : [siteMetadata.socialBanner],
      locale: 'en_US',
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
