'use client'
import { useLocale } from '@/components/LocaleProvider'
import { previewText } from '@/data/i18n/previews'

import { Workflow } from '@/demos/engineering-in-the-ai-era/workflow'

export default function WorkflowPreview() {
  const t = previewText(useLocale())
  return (
    <div className="post-cover col-start-1 mt-3 min-w-0 rounded-[9px] border border-[var(--journal-rule)] bg-[var(--journal-paper)] px-2 py-3 text-[var(--journal-ink)] [&_button]:cursor-pointer motion-safe:[&_button]:transition-colors [&_button:focus-visible]:outline-2 [&_button:focus-visible]:outline-offset-2 [&_button:focus-visible]:outline-[var(--journal-accent)]">
      <Workflow translate={t} />
    </div>
  )
}
