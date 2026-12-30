'use client'

import { Menu, MenuButton, MenuItems, MenuItem } from '@headlessui/react'
import { Check, ChevronDown, Globe } from 'lucide-react'
import { usePathname, useRouter } from 'next/navigation'
import { languageNames, locales, localized, messages } from '@/data/i18n'
import { useLocale } from './LocaleProvider'

export default function LanguageSwitch() {
  const lang = useLocale()
  const { nav } = messages(lang)
  const pathname = usePathname()
  const router = useRouter()
  return (
    <Menu as="div" className="relative">
      <MenuButton
        aria-label={nav.language}
        className="flex min-h-11 min-w-11 cursor-pointer items-center justify-center gap-1.5 rounded-md text-sm text-(--journal-ink) hover:bg-(--journal-card) data-open:bg-(--journal-card) lg:px-2"
      >
        <Globe size={19} aria-hidden="true" />
        <span className="hidden lg:inline">{nav.current}</span>
        <ChevronDown size={14} className="hidden lg:block" aria-hidden="true" />
      </MenuButton>
      <MenuItems className="absolute right-0 z-60 mt-1 w-40 rounded-xl border border-(--journal-rule) bg-(--journal-paper) p-1 text-sm text-(--journal-ink) shadow-lg outline-none max-[420px]:-right-12">
        {locales.map((locale) => (
          <MenuItem key={locale}>
            <button
              type="button"
              lang={locale}
              aria-current={locale === lang ? 'true' : undefined}
              className="flex min-h-11 w-full cursor-pointer items-center justify-between rounded-lg px-3 aria-current:font-semibold data-focus:bg-(--journal-card)"
              onClick={() => {
                if (locale !== lang)
                  router.push(
                    localized(pathname, locale) + window.location.search + window.location.hash
                  )
              }}
            >
              {languageNames[locale]}
              {locale === lang && <Check size={16} aria-hidden="true" />}
            </button>
          </MenuItem>
        ))}
      </MenuItems>
    </Menu>
  )
}
