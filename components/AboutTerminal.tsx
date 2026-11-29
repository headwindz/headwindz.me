'use client'

import { useRef, useState, type FormEvent, type ReactNode } from 'react'
import { Terminal } from 'lucide-react'

const views = ['about', 'interests', 'opensource'] as const
type View = (typeof views)[number]

export default function AboutTerminal({
  identity,
  children,
}: {
  identity: ReactNode
  children: ReactNode
}) {
  const input = useRef<HTMLInputElement>(null)
  const [view, setView] = useState<View>('about')
  const [command, setCommand] = useState('')
  const [message, setMessage] = useState('')
  const [history, setHistory] = useState<string[]>([])
  const [historyIndex, setHistoryIndex] = useState(-1)
  const matches = views.filter((item) => item.startsWith(command.toLowerCase()))
  const suggestion = command && matches[0] !== command.toLowerCase() ? matches[0] : undefined
  const run = (raw: string) => {
    const value = raw.trim().toLowerCase()
    if (!value) return
    if (views.includes(value as View)) {
      setView(value as View)
      setMessage(`Showing ${value}.`)
    } else {
      setMessage(`Unknown command: ${raw.trim()}.`)
    }
    setHistory((previous) => [...previous.slice(-19), raw.trim()])
    setHistoryIndex(-1)
    setCommand('')
  }
  const submit = (event: FormEvent) => {
    event.preventDefault()
    run(command)
  }

  return (
    <section
      className="overflow-hidden rounded-xl border border-[#44534a] bg-[#18201d] font-mono text-sm text-[#dce7df] shadow-[0_12px_30px_rgb(18_30_22/0.13)] max-sm:text-[0.8rem] [&_.terminal-section]:mt-0! [&_.terminal-section]:border-t-0! [&_.terminal-section]:pt-0! [&_a:focus-visible]:outline-2 [&_a:focus-visible]:outline-offset-3 [&_a:focus-visible]:outline-[#c0df99] [&[data-view='about']_:is(.terminal-interests,.terminal-opensource)]:hidden [&[data-view='interests']_:is(.terminal-profile,.terminal-opensource)]:hidden [&[data-view='opensource']_:is(.terminal-profile,.terminal-interests)]:hidden"
      data-view={view}
      aria-label="Interactive profile terminal"
    >
      <div className="flex items-center justify-between gap-4 border-b border-[#3d4a42] bg-[#232d28] px-5 py-[0.9rem] text-xs text-[#b1beb6] max-sm:px-4 max-sm:py-[0.8rem] max-sm:text-[0.65rem] [.home-profile_&]:py-[0.6rem]">
        <div className="flex gap-[0.45rem]" aria-hidden="true">
          <i className="block size-[9px] rounded-full bg-[#d58376]" />
          <i className="block size-[9px] rounded-full bg-[#d4bc73]" />
          <i className="block size-[9px] rounded-full bg-[#9abd88]" />
        </div>
        <span className="flex items-center gap-[0.6rem]">
          <Terminal size={15} aria-hidden="true" /> michael@headwindz: ~
        </span>
        <span className="flex items-center gap-[0.6rem] max-sm:hidden">profile.md</span>
      </div>
      <div className="flex flex-wrap items-center gap-5 px-8 pt-8 pb-6 max-sm:gap-4 max-sm:px-4 max-sm:pt-6 max-sm:pb-4 [&_h1]:text-[1.3rem] [&_h1]:leading-[1.4] [&_h1]:font-semibold [&_h1]:text-[#e6eee8] max-sm:[&_h1]:text-[1.05rem] [&_p]:mt-[0.4rem] [&_p]:text-[0.8rem] [&_p]:text-[#b1beb6] max-sm:[&_p]:text-[0.7rem] [.home-profile_&]:py-4">
        {identity}
      </div>
      <nav
        className="flex flex-wrap gap-[0.4rem] border-b border-[#3d4a42] px-8 pb-5 max-sm:px-4 max-sm:pb-4 [.home-profile_&]:pb-4"
        aria-label="Profile sections"
      >
        {views.map((item) => (
          <button
            key={item}
            onClick={() => run(item)}
            aria-pressed={view === item}
            className="min-h-10 cursor-pointer rounded-[5px] border border-[#485a4e] px-[0.8rem] py-[0.4rem] text-xs text-[#c2d0c7] hover:bg-[#29382e] focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[#c0df99] aria-pressed:border-[#b5d88d] aria-pressed:bg-[#b5d88d] aria-pressed:text-[#18201d]"
          >
            {item}
          </button>
        ))}
      </nav>
      <div className="min-h-40 p-8 max-sm:px-4 max-sm:py-6 [.home-profile_&]:min-h-0 [.home-profile_&]:py-4">
        <div className="max-w-[78ch]">{children}</div>
      </div>
      <div className="border-t border-[#3d4a42] bg-[#1c2721] px-8 pt-4 pb-5 max-sm:p-4">
        <p
          role="status"
          aria-live="polite"
          aria-atomic="true"
          className="mb-[0.65rem] min-h-[1.5em] text-xs leading-[1.7] [overflow-wrap:anywhere] text-[#b1beb6] empty:hidden"
        >
          {message}
        </p>
        <form
          onSubmit={submit}
          className="flex items-center gap-3 rounded-md border border-[#516557] bg-[#18201d] pr-1 pl-[0.65rem] focus-within:bg-[#202e25] max-sm:gap-[0.4rem]"
        >
          <label htmlFor="profile-command" className="text-[1.15rem] text-[#c0df99]">
            <span aria-hidden="true">❯</span>
            <span className="sr-only">Profile command</span>
          </label>
          <div className="group relative min-w-0 flex-1 font-mono text-base leading-normal font-normal tracking-normal">
            <input
              ref={input}
              className="w-full min-w-0 rounded-[3px] border-0 bg-transparent px-1 py-[0.65rem] text-base leading-normal font-normal tracking-normal text-[#e6eee8] caret-[#c0df99] placeholder:text-[#a3b3a8] placeholder:opacity-100 focus:shadow-none focus:ring-0 focus-visible:outline-none max-sm:placeholder:text-xs"
              id="profile-command"
              value={command}
              placeholder="Type a command"
              aria-describedby="command-hints"
              autoComplete="off"
              autoCapitalize="none"
              spellCheck={false}
              onChange={(event) => {
                setCommand(event.target.value)
                setHistoryIndex(-1)
              }}
              onKeyDown={(event) => {
                if (event.key === 'Tab' && !event.shiftKey && suggestion) {
                  event.preventDefault()
                  setCommand(suggestion)
                }
                if (event.key === 'Escape') {
                  setCommand('')
                  setHistoryIndex(-1)
                }
                if ((event.key === 'ArrowUp' || event.key === 'ArrowDown') && history.length) {
                  event.preventDefault()
                  const next =
                    event.key === 'ArrowUp'
                      ? Math.min(historyIndex + 1, history.length - 1)
                      : Math.max(historyIndex - 1, -1)
                  setHistoryIndex(next)
                  setCommand(next < 0 ? '' : history[history.length - 1 - next])
                }
              }}
            />
            {suggestion && (
              <span
                className="pointer-events-none absolute inset-0 overflow-hidden px-1 py-[0.65rem] whitespace-pre text-[#8c9d91] [&_span]:invisible"
                aria-hidden="true"
              >
                <span>{command}</span>
                {suggestion.slice(command.length)}
              </span>
            )}
            {!command && (
              <i
                className="pointer-events-none absolute top-1/2 left-1 h-[1em] w-[0.46em] -translate-y-1/2 bg-[#c0df99] group-focus-within:hidden motion-safe:animate-[command-blink_1.2s_step-end_infinite]"
                aria-hidden="true"
              />
            )}
          </div>
          <button
            type="submit"
            aria-label="Run command"
            className="flex min-h-11 w-11 cursor-pointer items-center justify-center self-stretch rounded-r-[5px] text-[#c0df99] hover:bg-[#354b39] focus-visible:bg-[#354b39] focus-visible:outline-none"
          >
            ↵
          </button>
        </form>
        <div
          className="mt-2 flex flex-wrap items-center gap-x-[0.6rem] gap-y-[0.3rem] text-xs text-[#b1beb6]"
          id="command-hints"
        >
          <span>{suggestion ? 'Tab to complete' : 'Commands'}</span>
          {matches.map((item) => (
            <button
              type="button"
              className="cursor-pointer rounded-[3px] px-[0.4rem] py-[0.2rem] text-[#c0df99] hover:bg-[#2e3d32] focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[#c0df99]"
              key={item}
              onClick={() => {
                setCommand(item)
                input.current?.focus()
              }}
            >
              {item}
            </button>
          ))}
          {!matches.length && <span>No matching command.</span>}
        </div>
      </div>
    </section>
  )
}
