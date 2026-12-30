'use client'
import LanguageSwitch from './LanguageSwitch'
import { useMessages } from './LocaleProvider'
import siteMetadata from '@/data/siteMetadata'
import DesktopNav from './DesktopNav'
import Link from './Link'
import MobileNav from './MobileNav'
import ThemeSwitch from './ThemeSwitch'
import SearchButton from './SearchButton'
import { Github } from './social-icons/icons'

const Header = () => {
  const { nav } = useMessages()
  const headerClass = `flex items-center justify-between gap-4 min-h-20 max-[767.01px]:min-h-17 max-[639.01px]:gap-1 max-[359px]:gap-0 ${siteMetadata.stickyNav ? ' sticky top-0 z-50' : ''}`

  return (
    <header className={headerClass}>
      <Link href={'/'} aria-label={siteMetadata.headerTitle}>
        <span className="relative z-[0] inline-block font-sans text-[1.45rem] font-bold tracking-[-0.025em] after:absolute after:bottom-[1px] after:left-[-3px] after:z-[-1] after:h-[9px] after:[width:calc(100%_+_7px)] after:[transform:rotate(-2deg)] after:[border-radius:35%_20%_25%_15%] after:bg-[var(--notebook-mark)] after:[content:''] max-[639.01px]:text-base max-[639.01px]:whitespace-nowrap">
          {siteMetadata.headerTitle}
        </span>
      </Link>
      <div className="flex items-center gap-1 leading-5 max-[359px]:gap-0 sm:gap-2">
        <DesktopNav />
        <LanguageSwitch />
        <SearchButton />
        <ThemeSwitch />
        <Link
          href={siteMetadata.siteRepo}
          aria-label={nav.source}
          className="hidden size-11 shrink-0 items-center justify-center rounded-md text-[var(--journal-ink)] hover:text-[var(--journal-accent)] min-[760px]:inline-flex"
        >
          <Github aria-hidden="true" className="size-5 fill-current" />
        </Link>
        <MobileNav />
      </div>
    </header>
  )
}

export default Header
