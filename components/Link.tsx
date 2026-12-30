'use client'
import { localized } from '@/data/i18n'
import { useLocale } from './LocaleProvider'
/* eslint-disable jsx-a11y/anchor-has-content */
import Link from 'next/link'
import type { LinkProps } from 'next/link'
import { AnchorHTMLAttributes } from 'react'

const CustomLink = ({ href, ...rest }: LinkProps & AnchorHTMLAttributes<HTMLAnchorElement>) => {
  const lang = useLocale()
  const isInternalLink = href && href.startsWith('/')
  const isAnchorLink = href && href.startsWith('#')

  if (isInternalLink) {
    return (
      <Link
        className="break-words"
        href={
          /^\/(?:$|[?#]|(?:blog|projects|tags|about|ai-resources)(?:[/?#]|$))/.test(href)
            ? localized(href, lang)
            : href
        }
        {...rest}
      />
    )
  }

  if (isAnchorLink) {
    return <a className="break-words" href={href} {...rest} />
  }

  return (
    <a className="break-words" target="_blank" rel="noopener noreferrer" href={href} {...rest} />
  )
}

export default CustomLink
