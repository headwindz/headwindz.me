'use client'
import { useMessages } from './LocaleProvider'

import { useRef, useState, type FormEvent, type ReactNode } from 'react'
import { CornerDownLeft, Terminal } from 'lucide-react'

const views = ['whoami', 'opensource', 'projects', 'connect'] as const
type View = (typeof views)[number]

const illustrations: Record<View, string> = {
  whoami: ` .------------------.
 | $ whoami         |
 |   headwindz      |
 | $ *              |
 '------------------'
   [_][_][_][_][_]`,
  opensource: String.raw` .--- git log ------.
 | *   main         |
 | |\               |
 | | o feature      |
 | |/               |
 '------------------'`,
  projects: ` +------------------+
 | o o o            |
 +------------------+
 | [web3] [ai] [*]  |
 |  ====   ==  ===  |
 +------------------+`,
  connect: String.raw` .----------.
 |  hello*  |
 '---. .----'
      V  .-----.
         | ... |
         '-----'`,
}

function displayCommand(view: View) {
  return view === 'whoami' ? view : `cat ${view}.md`
}

const fileCommands = views.filter((view) => view !== 'whoami').map(displayCommand)

export default function AboutTerminal({
  identity,
  contactLinks,
  projects,
  children,
}: {
  identity: ReactNode
  contactLinks: ReactNode
  projects: ReactNode
  children: ReactNode
}) {
  const input = useRef<HTMLInputElement>(null)
  const t = useMessages().profile
  const [view, setView] = useState<View>('whoami')
  const [command, setCommand] = useState('')
  const [message, setMessage] = useState('')
  const [history, setHistory] = useState<string[]>([])
  const [historyIndex, setHistoryIndex] = useState(-1)
  const commands = command.toLowerCase().startsWith('ca') ? fileCommands : views
  const matches = commands.filter((item) => item.startsWith(command.toLowerCase()))
  const suggestion = command && matches[0] !== command.toLowerCase() ? matches[0] : undefined
  const run = (raw: string) => {
    const value = raw.trim().toLowerCase()
    if (!value) return
    const nextView = views.find((item) => item === value || displayCommand(item) === value)
    if (nextView) {
      setView(nextView)
      setMessage(t.showing(t[nextView]))
    } else {
      setMessage(t.unknown(raw.trim()))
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
      className="overflow-hidden rounded-[14px] border border-[#44534a] bg-[#18201d] font-mono text-sm text-[#dce7df] selection:bg-[#f3d56b] selection:text-[#18201d] max-sm:text-[0.8rem] [&_.terminal-section]:mt-0! [&_.terminal-section]:border-t-0! [&_.terminal-section]:pt-0! [&_.terminal-section_h2]:text-[#f3d56b] [&_a:focus-visible]:outline-2 [&_a:focus-visible]:outline-offset-3 [&_a:focus-visible]:outline-[#c0df99] [&:not([data-view='opensource'])_.terminal-opensource]:hidden [&:not([data-view='whoami'])_.terminal-profile]:hidden"
      data-view={view}
      aria-label={t.terminal}
    >
      <div className="flex items-center justify-between gap-4 border-b border-[#3d4a42] bg-[#232d28] px-5 py-3 text-xs text-[#b1beb6] max-sm:gap-2 max-sm:px-4 max-sm:py-[0.8rem] max-sm:text-[0.65rem]">
        <div className="flex gap-[0.45rem] max-sm:hidden" aria-hidden="true">
          <i className="block size-[9px] rounded-full bg-[#d58376]" />
          <i className="block size-[9px] rounded-full bg-[#d4bc73]" />
          <i className="block size-[9px] rounded-full bg-[#9abd88]" />
        </div>
        <span className="flex items-center gap-[0.6rem]">
          <Terminal size={15} aria-hidden="true" /> michael@headwindz
        </span>
        <span className="whitespace-nowrap">{displayCommand(view)}</span>
      </div>
      <div className="flex items-center justify-between gap-6 bg-[radial-gradient(ellipse_at_top_right,#354337,transparent_65%)] px-8 py-6 max-sm:px-4">
        <div className="flex flex-wrap items-center gap-x-5 gap-y-3 [&_h1]:font-sans [&_h1]:text-[clamp(1.7rem,4vw,3.25rem)] [&_h1]:leading-none [&_h1]:font-semibold [&_h1]:tracking-[-0.04em] [&_h1]:text-[#e6eee8] [&_p]:mt-2 [&_p]:text-xs [&_p]:text-[#b1beb6]">
          {identity}
        </div>
        <pre
          aria-hidden="true"
          key={view}
          className="shrink-0 font-mono text-[clamp(0.625rem,1.65vw,0.875rem)] leading-none text-[#c0df99] select-none max-[479px]:hidden"
        >
          {illustrations[view].split('*').map((part, index) => (
            <span key={index}>
              {index > 0 && (
                <span className="text-[#f3d56b] motion-safe:animate-[command-blink_1s_step-end_4]">
                  {view === 'whoami' ? '_' : '*'}
                </span>
              )}
              {part}
            </span>
          ))}
        </pre>
      </div>
      <nav
        className="flex flex-wrap gap-[0.4rem] border-b border-[#3d4a42] px-8 pb-4 max-sm:px-4"
        aria-label={t.sections}
      >
        {views.map((item) => (
          <button
            key={item}
            onClick={() => run(item)}
            aria-pressed={view === item}
            className="min-h-10 cursor-pointer rounded-[5px] border border-[#485a4e] px-[0.8rem] py-[0.4rem] text-xs text-[#c2d0c7] hover:bg-[#29382e] focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[#c0df99] aria-pressed:border-[#f3d56b] aria-pressed:bg-[#f3d56b] aria-pressed:text-[#18201d] motion-safe:transition-colors"
          >
            {t[item]}
          </button>
        ))}
      </nav>
      <div className="px-8 py-6 font-sans text-[0.95rem] max-sm:px-4 [&_.content-header>a[aria-hidden]]:hidden">
        <div className="terminal-section" hidden={view !== 'projects'}>
          {projects}
        </div>
        {children}
        <div className="terminal-section" hidden={view !== 'connect'}>
          <h2>{t.contact}</h2>
          {contactLinks}
        </div>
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
          className="flex items-center gap-3 rounded-md border border-[#516557] bg-[#18201d] pr-1 pl-[0.65rem] focus-within:border-[#f3d56b] focus-within:bg-[#202e25] max-sm:gap-[0.4rem]"
        >
          <label htmlFor="profile-command" className="text-[1.15rem] text-[#c0df99]">
            <span aria-hidden="true">❯</span>
            <span className="sr-only">{t.command}</span>
          </label>
          <div className="group relative min-w-0 flex-1 font-mono text-base leading-normal font-normal tracking-normal">
            <input
              ref={input}
              className="w-full min-w-0 rounded-[3px] border-0 bg-transparent px-1 py-[0.65rem] text-base leading-normal font-normal tracking-normal text-[#e6eee8] caret-[#c0df99] placeholder:text-[#a3b3a8] placeholder:opacity-100 focus:shadow-none focus:ring-0 focus-visible:outline-none max-sm:placeholder:text-xs"
              id="profile-command"
              value={command}
              placeholder={t.placeholder}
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
            aria-label={t.run}
            className="flex min-h-11 w-11 cursor-pointer items-center justify-center self-stretch rounded-r-[5px] text-[#c0df99] hover:bg-[#354b39] focus-visible:bg-[#354b39] focus-visible:outline-none"
          >
            <CornerDownLeft size={16} aria-hidden="true" />
          </button>
        </form>
        <div
          className="mt-2 flex flex-wrap items-center gap-x-[0.6rem] gap-y-[0.3rem] text-xs text-[#b1beb6]"
          id="command-hints"
        >
          <span>{suggestion ? t.complete : t.commands}</span>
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
          {!matches.length && <span>{t.none}</span>}
        </div>
      </div>
    </section>
  )
}
