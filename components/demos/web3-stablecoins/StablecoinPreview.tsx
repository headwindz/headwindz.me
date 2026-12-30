'use client'
import { useLocale } from '@/components/LocaleProvider'
import { previewText } from '@/data/i18n/previews'

import { useState } from 'react'
import { ArrowRight } from 'lucide-react'

export default function StablecoinPreview() {
  const t = previewText(useLocale())
  const [minted, setMinted] = useState(false)
  return (
    <div
      className="post-cover [grid-column:1] mt-3 min-w-0 overflow-hidden rounded-[9px] bg-[var(--journal-card)] p-4 text-[0.8rem] [border:1px_solid_var(--journal-rule)] [&_button]:min-h-10 [&_button]:cursor-pointer"
      aria-label={t('Simplified stablecoin mint and redeem illustration')}
    >
      <div className="flex items-center justify-around gap-4 [&_div]:flex [&_div]:flex-col [&_div]:gap-[0.4rem] [&_span]:text-[var(--journal-muted)] [&_strong]:text-[1.8rem] [&_strong]:font-medium [&_strong]:tabular-nums">
        <div>
          <span>{t('Reserve')}</span>
          <strong>{minted ? '$100' : '$0'}</strong>
        </div>
        <span aria-hidden="true">⇄</span>
        <div>
          <span>{t('Tokens issued')}</span>
          <strong>{minted ? '100' : '0'}</strong>
        </div>
      </div>
      <div className="mt-4 flex items-center justify-between gap-2 pt-2 [border-top:1px_dashed_var(--journal-rule)] [&_>_span]:text-[0.7rem] [&_>_span]:text-[var(--journal-muted)] [&_button]:flex [&_button]:items-center [&_button]:gap-2 [&_button]:rounded-[5px] [&_button]:bg-[var(--notebook-mark)] [&_button]:px-[0.6rem]">
        <span>{t('Illustrative 1:1 backing')}</span>
        <button onClick={() => setMinted(!minted)}>
          {minted ? t('Redeem 100') : t('Mint 100')} <ArrowRight size={14} />
        </button>
      </div>
    </div>
  )
}
