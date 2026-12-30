'use client'
import { useLocale } from '@/components/LocaleProvider'
import { previewText } from '@/data/i18n/previews'

import { useState } from 'react'
import { Code2, Monitor, Terminal } from 'lucide-react'

export default function WorkspacePreview() {
  const t = previewText(useLocale())
  const [active, setActive] = useState(0)
  const tools = [
    {
      name: 'VS Code',
      Icon: Code2,
      text: 'editor.settings',
      code: 'formatOnSave: true\nESLint + Prettier\nVim keybindings',
    },
    {
      name: 'Warp',
      Icon: Terminal,
      text: 'terminal',
      code: '$ pnpm dev\n→ localhost:3000\nReady to build.',
    },
    {
      name: t('Hardware'),
      Icon: Monitor,
      text: 'desk.setup',
      code: 'MacBook Pro\nMagic Trackpad\nVarmilo keyboard',
    },
  ]
  return (
    <div
      className="post-cover [grid-column:1] mt-3 min-w-0 overflow-hidden rounded-[9px] bg-[#18201d] text-[0.8rem] text-[#dce7df] [border:1px_solid_var(--journal-rule)] [&_button]:min-h-10 [&_button]:cursor-pointer"
      aria-label={t('Development workspace preview')}
    >
      <div className="[padding:0.85rem_1rem] [&_>_span]:text-[0.7rem] [&_>_span]:text-[#b1beb6] [&_pre]:mt-2 [&_pre]:min-h-[4.5em] [&_pre]:text-[0.8rem] [&_pre]:leading-[1.5] [&_pre]:whitespace-pre-wrap">
        <span>{tools[active].text}</span>
        <pre aria-live="polite">{tools[active].code}</pre>
      </div>
      <div className="flex gap-[0.4rem] [padding:0.4rem_0.6rem] [border-top:1px_solid_#3d4a42] [&_button]:flex [&_button]:flex-1 [&_button]:items-center [&_button]:justify-center [&_button]:gap-[0.4rem] [&_button]:rounded-[5px] [&_button]:text-xs max-[450.01px]:[&_button]:text-[0.65rem] [&_button[aria-pressed='true']]:bg-[#344239] [&_button[aria-pressed='true']]:text-[#c0df99]">
        {tools.map(({ name, Icon }, i) => (
          <button key={name} onClick={() => setActive(i)} aria-pressed={active === i}>
            <Icon size={18} aria-hidden="true" />
            {name}
          </button>
        ))}
      </div>
    </div>
  )
}
