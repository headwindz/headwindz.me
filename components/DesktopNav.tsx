'use client'
import { useMessages } from './LocaleProvider'

import { unlocalized } from '@/data/i18n'
import { usePathname } from 'next/navigation'
import Link from './Link'
import headerNavLinks from '@/data/headerNavLinks'

export default function DesktopNav() {
  const t = useMessages().nav
  const pathname = unlocalized(usePathname())
  const activeLink =
    headerNavLinks.find((link) => pathname === link.href) ??
    headerNavLinks.find((link) => pathname.startsWith(`${link.href}/`))
  return (
    <nav
      aria-label={t.main}
      className="mr-4 flex items-center gap-[0.35rem] max-[767.01px]:mr-[0.4rem] max-[767.01px]:gap-0 max-[639.01px]:hidden [&_a]:flex [&_a]:min-h-11 [&_a]:items-center [&_a]:[border-radius:7px_10px_7px_9px] [&_a]:[padding:0.5rem_0.8rem] [&_a]:text-[0.9rem] [&_a]:[border:1px_solid_transparent] max-[767.01px]:[&_a]:p-2 max-[767.01px]:[&_a]:text-[0.8rem] [&_a:hover]:bg-[var(--journal-card)] [&_a[aria-current]]:[transform:rotate(-2deg)] [&_a[aria-current]]:[border-color:var(--journal-rule)] [&_a[aria-current]]:bg-[var(--journal-card)] [&_a[aria-current]]:font-semibold [&_a[aria-current]]:[box-shadow:var(--notebook-shadow)]"
    >
      {headerNavLinks
        .filter((link) => link.href !== '/')
        .map((link) => {
          const active = activeLink === link
          return (
            <Link key={link.href} href={link.href} aria-current={active ? 'page' : undefined}>
              {t[link.label]}
            </Link>
          )
        })}
    </nav>
  )
}
