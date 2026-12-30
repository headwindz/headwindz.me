'use client'
import { useMessages } from './LocaleProvider'

import { useEffect, useState, useId, type MouseEvent } from 'react'
import { flushSync } from 'react-dom'
import { useTheme } from 'next-themes'

export default function ThemeSwitch() {
  const t = useMessages().nav
  const maskId = useId()
  const [mounted, setMounted] = useState(false)
  const { setTheme, resolvedTheme } = useTheme()
  useEffect(() => setMounted(true), [])
  const light = mounted && resolvedTheme === 'light'

  const toggle = (event: MouseEvent<HTMLButtonElement>) => {
    const next = light ? 'dark' : 'light'
    if (
      !document.startViewTransition ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      setTheme(next)
      return
    }
    const rect = event.currentTarget.getBoundingClientRect()
    const x = rect.left + rect.width / 2
    const y = rect.top + rect.height / 2
    const radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y))
    const transition = document.startViewTransition(() => {
      flushSync(() => setTheme(next))
    })
    void transition.ready
      .then(() => {
        document.documentElement.animate(
          { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
          {
            duration: 500,
            easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
            pseudoElement: '::view-transition-new(root)',
          }
        )
      })
      .catch(() => {})
  }

  return (
    <div
      className="reading-light flex items-center text-[var(--journal-ink)] [&_svg]:[overflow:visible] [&_svg_path]:[stroke:currentColor] [&_svg_path]:[stroke-width:1.5] [&_svg_path]:[stroke-linecap:round] [&_svg_path]:[stroke-linejoin:round] [&_svg_rect]:[stroke:currentColor] [&_svg_rect]:[stroke-width:1.5] [&_svg_rect]:[stroke-linecap:round] [&_svg_rect]:[stroke-linejoin:round]"
      data-lit={light}
    >
      <button
        className="reading-light-switch relative grid h-13 w-[46px] cursor-pointer place-items-center"
        disabled={!mounted}
        aria-label={light ? t.dark : t.light}
        title={light ? t.dark : t.light}
        onClick={toggle}
      >
        <svg
          className="[overflow:visible] text-[var(--journal-ink)] [.reading-light-switch:hover_&]:text-[var(--journal-accent)]"
          viewBox="0 0 32 32"
          width="28"
          height="28"
          aria-hidden="true"
        >
          <defs>
            <mask id={maskId}>
              <rect width="32" height="32" fill="white" />
              <circle
                className="[transform:translate(0,_0)] [transition:transform_450ms_cubic-bezier(0.22,_1,_0.36,_1)] motion-reduce:transition-none [.reading-light[data-lit='true']_&]:[transform:translate(12px,_-12px)]"
                cx="22"
                cy="10"
                r="8"
                fill="black"
              />
            </mask>
          </defs>
          <g
            className="[transform-origin:16px_16px] [transform:rotate(-70deg)_scale(0.5)] opacity-[0] [transition:transform_450ms_cubic-bezier(0.22,_1,_0.36,_1),_opacity_250ms_ease-out] motion-reduce:transition-none [.reading-light[data-lit='true']_&]:[transform:rotate(0)_scale(1)] [.reading-light[data-lit='true']_&]:opacity-[1]"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
          >
            <path d="M16 2v3M16 27v3M2 16h3M27 16h3M6.1 6.1l2.1 2.1M23.8 23.8l2.1 2.1M6.1 25.9l2.1-2.1M23.8 8.2l2.1-2.1" />
          </g>
          <circle
            className="[transform-origin:center] [transition:transform_450ms_cubic-bezier(0.22,_1,_0.36,_1)] motion-reduce:transition-none"
            cx="16"
            cy="16"
            r="8"
            fill="currentColor"
            mask={`url(#${maskId})`}
          />
        </svg>
      </button>
    </div>
  )
}
