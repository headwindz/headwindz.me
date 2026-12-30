'use client'
import { useMessages } from './LocaleProvider'
import { Flame } from 'lucide-react'

export default function HotBadge() {
  return (
    <span className="inline-flex items-center gap-1 rounded-full bg-orange-100 px-2 py-0.5 text-xs font-semibold text-orange-800 dark:bg-orange-400/15 dark:text-orange-300">
      <Flame size={13} aria-hidden="true" />
      {useMessages().posts.hot}
    </span>
  )
}
