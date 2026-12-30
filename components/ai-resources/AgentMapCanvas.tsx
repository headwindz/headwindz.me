'use client'
import { messages } from '@/data/i18n'
import { useLocale } from '@/components/LocaleProvider'
import { resourceMessages } from '@/data/i18n/resources'

/* The map is a custom keyboard-operated application with native topic buttons inside. */
/* eslint-disable jsx-a11y/no-noninteractive-element-interactions, jsx-a11y/no-noninteractive-tabindex */

import { useEffect, useRef, useState, type ReactNode } from 'react'
import { Maximize, Minus, Plus } from 'lucide-react'

type View = { x: number; y: number; scale: number }
const clampScale = (scale: number) => Math.max(0.2, Math.min(2.5, scale))

export default function AgentMapCanvas({ children }: { children: ReactNode }) {
  const lang = useLocale()
  const t = resourceMessages(lang)
  const { diagram } = messages(lang)
  const viewport = useRef<HTMLDivElement>(null)
  const view = useRef<View>({ x: 0, y: 0, scale: 1 })
  const [camera, setCamera] = useState(view.current)
  const [dragging, setDragging] = useState(false)
  const pointers = useRef(new Map<number, { x: number; y: number }>())
  const moved = useRef(false)
  const distance = useRef(0)
  const start = useRef({ x: 0, y: 0 })

  function move(next: View) {
    view.current = next
    setCamera(next)
  }

  function zoom(factor: number, x?: number, y?: number) {
    const element = viewport.current
    if (!element) return
    const current = view.current
    const anchorX = x ?? element.clientWidth / 2
    const anchorY = y ?? element.clientHeight / 2
    const scale = clampScale(current.scale * factor)
    const ratio = scale / current.scale
    move({
      x: anchorX - (anchorX - current.x) * ratio,
      y: anchorY - (anchorY - current.y) * ratio,
      scale,
    })
  }

  function fit() {
    const element = viewport.current
    if (!element) return
    const scale = Math.min(1, (element.clientWidth - 24) / 1000, (element.clientHeight - 24) / 920)
    move({
      x: (element.clientWidth - 1000 * scale) / 2,
      y: (element.clientHeight - 920 * scale) / 2,
      scale,
    })
  }

  useEffect(() => {
    const element = viewport.current
    if (!element) return
    move({
      x: (element.clientWidth - 1000) / 2,
      y: (element.clientHeight - 920) / 2,
      scale: 1,
    })
    const wheel = (event: WheelEvent) => {
      // Trackpad pinch gestures arrive as Ctrl+wheel; ordinary wheel events scroll the page.
      if (!event.ctrlKey) return
      event.preventDefault()
      const rect = element.getBoundingClientRect()
      const delta =
        event.deltaY *
        (event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? element.clientHeight : 1)
      zoom(
        Math.exp(-Math.max(-100, Math.min(100, delta)) * 0.005),
        event.clientX - rect.left,
        event.clientY - rect.top
      )
    }
    element.addEventListener('wheel', wheel, { passive: false })
    return () => {
      element.removeEventListener('wheel', wheel)
    }
    // Camera values are read through refs so the listener stays stable during gestures.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return (
    <div className="relative">
      <div
        ref={viewport}
        role="application"
        aria-label={t.canvas}
        tabIndex={0}
        className={`relative h-[85dvh] min-h-[600px] touch-none overflow-hidden rounded-b-2xl bg-[radial-gradient(circle,var(--journal-rule)_0.7px,transparent_1px),radial-gradient(ellipse_at_center,var(--notebook-note),var(--journal-paper)_72%)] bg-size-[24px_24px,100%_100%] select-none lg:h-[1000px] ${dragging ? 'cursor-grabbing' : 'cursor-grab'}`}
        onPointerDown={(event) => {
          if (event.button !== 0) return
          if (pointers.current.size === 0) {
            moved.current = false
            start.current = { x: event.clientX, y: event.clientY }
          }
          pointers.current.set(event.pointerId, { x: event.clientX, y: event.clientY })
          if (pointers.current.size === 2) {
            const [a, b] = [...pointers.current.values()]
            distance.current = Math.hypot(a.x - b.x, a.y - b.y)
            moved.current = true
          }
        }}
        onPointerMove={(event) => {
          const previous = pointers.current.get(event.pointerId)
          if (!previous) return
          const point = { x: event.clientX, y: event.clientY }
          const oldPoints = [...pointers.current.values()]
          pointers.current.set(event.pointerId, point)
          if (
            !moved.current &&
            Math.hypot(point.x - start.current.x, point.y - start.current.y) < 5
          )
            return
          moved.current = true
          setDragging(true)
          event.currentTarget.setPointerCapture(event.pointerId)
          if (pointers.current.size === 2) {
            const [a, b] = [...pointers.current.values()]
            const midpoint = { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 }
            const oldMidpoint = {
              x: (oldPoints[0].x + oldPoints[1].x) / 2,
              y: (oldPoints[0].y + oldPoints[1].y) / 2,
            }
            const nextDistance = Math.hypot(a.x - b.x, a.y - b.y)
            const rect = event.currentTarget.getBoundingClientRect()
            move({
              ...view.current,
              x: view.current.x + midpoint.x - oldMidpoint.x,
              y: view.current.y + midpoint.y - oldMidpoint.y,
            })
            if (distance.current > 0)
              zoom(nextDistance / distance.current, midpoint.x - rect.left, midpoint.y - rect.top)
            distance.current = nextDistance
          } else if (pointers.current.size === 1) {
            move({
              ...view.current,
              x: view.current.x + point.x - previous.x,
              y: view.current.y + point.y - previous.y,
            })
          }
        }}
        onPointerUp={(event) => {
          pointers.current.delete(event.pointerId)
          if (event.currentTarget.hasPointerCapture(event.pointerId))
            event.currentTarget.releasePointerCapture(event.pointerId)
          if (pointers.current.size === 0) setDragging(false)
        }}
        onPointerCancel={(event) => {
          pointers.current.delete(event.pointerId)
          moved.current = true
          setDragging(false)
        }}
        onLostPointerCapture={(event) => {
          if (event.target !== event.currentTarget) return
          pointers.current.delete(event.pointerId)
          if (pointers.current.size === 0) setDragging(false)
        }}
        onClickCapture={(event) => {
          if (moved.current && event.detail !== 0) {
            event.preventDefault()
            event.stopPropagation()
          }
        }}
        onDoubleClick={(event) => {
          if ((event.target as HTMLElement).closest('button')) return
          const rect = event.currentTarget.getBoundingClientRect()
          zoom(1.4, event.clientX - rect.left, event.clientY - rect.top)
        }}
        onKeyDown={(event) => {
          if (event.target !== event.currentTarget) return
          const deltas: Record<string, [number, number]> = {
            ArrowLeft: [60, 0],
            ArrowRight: [-60, 0],
            ArrowUp: [0, 60],
            ArrowDown: [0, -60],
          }
          if (deltas[event.key]) {
            event.preventDefault()
            const [x, y] = deltas[event.key]
            move({ ...view.current, x: view.current.x + x, y: view.current.y + y })
          } else if (['+', '=', '-', '0'].includes(event.key)) {
            event.preventDefault()
            if (event.key === '0') fit()
            else zoom(event.key === '-' ? 1 / 1.25 : 1.25)
          }
        }}
      >
        <div
          className="absolute top-0 left-0 h-[920px] w-[1000px] origin-top-left"
          style={{ transform: `translate(${camera.x}px, ${camera.y}px) scale(${camera.scale})` }}
        >
          {children}
        </div>
      </div>
      <div
        className="absolute top-3 right-3 flex items-center gap-1 rounded-xl border border-[var(--journal-rule)] bg-[var(--journal-card)] p-1 text-[var(--journal-ink)] shadow-lg sm:top-5 sm:right-5"
        aria-label={t.controls}
        role="group"
      >
        <button
          type="button"
          aria-label={diagram.zoomOut}
          disabled={camera.scale <= 0.2}
          onClick={() => zoom(1 / 1.25)}
          className="grid size-11 place-items-center rounded hover:bg-[var(--notebook-mark)] disabled:cursor-default disabled:opacity-40"
        >
          <Minus size={18} />
        </button>
        <output className="min-w-12 text-center text-xs tabular-nums" aria-label={t.zoom}>
          {Math.round(camera.scale * 100)}%
        </output>
        <button
          type="button"
          aria-label={diagram.zoomIn}
          disabled={camera.scale >= 2.5}
          onClick={() => zoom(1.25)}
          className="grid size-11 place-items-center rounded hover:bg-[var(--notebook-mark)] disabled:cursor-default disabled:opacity-40"
        >
          <Plus size={18} />
        </button>
        <button
          type="button"
          aria-label={t.fit}
          title={t.fit + ' (0)'}
          onClick={fit}
          className="grid size-11 place-items-center rounded hover:bg-[var(--notebook-mark)]"
        >
          <Maximize size={18} />
        </button>
      </div>
    </div>
  )
}
