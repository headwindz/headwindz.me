'use client'
import { ChineseSearchButton } from './ChineseSearch'
import { useLocale, useMessages } from './LocaleProvider'
import { AlgoliaButton } from 'pliny/search/AlgoliaButton'
import { KBarButton } from 'pliny/search/KBarButton'
import siteMetadata from '@/data/siteMetadata'

const SearchButton = () => {
  const lang = useLocale()
  const { nav } = useMessages()
  if (
    siteMetadata.search &&
    (siteMetadata.search.provider === 'algolia' || siteMetadata.search.provider === 'kbar')
  ) {
    const SearchButtonWrapper =
      lang === 'zh-CN'
        ? ChineseSearchButton
        : siteMetadata.search.provider === 'algolia'
          ? AlgoliaButton
          : KBarButton

    return (
      <SearchButtonWrapper
        aria-label={nav.search}
        className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-md hover:bg-gray-100 dark:hover:bg-gray-900"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth={1.5}
          stroke="currentColor"
          className="hover:text-primary-500 dark:hover:text-primary-400 h-6 w-6 text-gray-900 dark:text-gray-100"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z"
          />
        </svg>
      </SearchButtonWrapper>
    )
  }
}

export default SearchButton
