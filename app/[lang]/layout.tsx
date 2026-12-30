import 'css/tailwind.css'
import 'pliny/search/algolia.css'
import 'remark-github-blockquote-alert/alert.css'

import { Space_Grotesk } from 'next/font/google'
import { Analytics, AnalyticsConfig } from 'pliny/analytics'
import SearchProvider from '@/components/SearchProvider'
import { SpeedInsights } from '@vercel/speed-insights/next'
import Header from '@/components/Header'
import SectionContainer from '@/components/SectionContainer'
import ScrollTopAndComment from '@/components/ScrollTopAndComment'
import Footer from '@/components/Footer'
import siteMetadata from '@/data/siteMetadata'
import { ThemeProviders } from '../theme-providers'
import { siteAlternates } from '../seo'
import { locales, messages, type LocalePage } from '@/data/i18n'
import { LocaleProvider } from '@/components/LocaleProvider'
import { notFound } from 'next/navigation'
import { Metadata } from 'next'

const space_grotesk = Space_Grotesk({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-space-grotesk',
})

export async function generateMetadata({ params }: LocalePage): Promise<Metadata> {
  const { lang } = await params
  const description = lang === 'en' ? siteMetadata.description : messages(lang).description
  return {
    metadataBase: new URL(siteMetadata.siteUrl),
    title: {
      default: siteMetadata.title,
      template: `%s | ${siteMetadata.title}`,
    },
    description,
    openGraph: {
      title: siteMetadata.title,
      description,
      url: './',
      siteName: siteMetadata.title,
      images: [siteMetadata.socialBanner],
      locale: lang === 'en' ? 'en_US' : 'zh_CN',
      type: 'website',
    },
    alternates: siteAlternates,
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        'max-video-preview': -1,
        'max-image-preview': 'large',
        'max-snippet': -1,
      },
    },
    twitter: {
      title: siteMetadata.title,
      card: 'summary_large_image',
      images: [siteMetadata.socialBanner],
    },
  }
}
export const dynamicParams = false
export function generateStaticParams() {
  return locales.map((lang) => ({ lang }))
}

export default async function RootLayout({
  children,
  params,
}: LocalePage & { children: React.ReactNode }) {
  const { lang } = await params
  if (!locales.includes(lang)) notFound()
  const { nav } = messages(lang)
  return (
    <html
      lang={lang}
      className={`${space_grotesk.variable} scroll-smooth`}
      suppressHydrationWarning
    >
      <meta name="msapplication-TileColor" content="#000000" />
      <meta name="theme-color" media="(prefers-color-scheme: light)" content="#fff" />
      <meta name="theme-color" media="(prefers-color-scheme: dark)" content="#000" />
      <body className="journal-site antialiased">
        <a href="#main-content" className="skip-link">
          {nav.skip}
        </a>
        <LocaleProvider value={lang}>
          <ThemeProviders>
            <Analytics analyticsConfig={siteMetadata.analytics as AnalyticsConfig} />
            <SectionContainer>
              <SearchProvider>
                <Header />
                <main id="main-content" tabIndex={-1} className="pb-4 outline-none">
                  {children}
                </main>
              </SearchProvider>
              <Footer />
            </SectionContainer>
            <ScrollTopAndComment />
          </ThemeProviders>
        </LocaleProvider>
        <SpeedInsights />
      </body>
    </html>
  )
}
