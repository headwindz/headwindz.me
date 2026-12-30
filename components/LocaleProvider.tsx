'use client'

import { createContext, useContext } from 'react'
import { messages, type Locale } from '@/data/i18n'

const LocaleContext = createContext<Locale>('en')
export function LocaleProvider({ value, children }: { value: Locale; children: React.ReactNode }) {
  return <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>
}
export const useLocale = () => useContext(LocaleContext)
export const useMessages = () => messages(useLocale())
