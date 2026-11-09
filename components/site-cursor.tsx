"use client"

import { useEffect, useRef } from "react"

const INTERACTIVE = "a, button, summary, label, [role='button'], [role='link']"
const FIELD = "input, textarea, select, [contenteditable='true']"

export function SiteCursor() {
  const rootRef = useRef<HTMLDivElement>(null)
  const ringRef = useRef<HTMLDivElement>(null)
  const coreRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine)").matches
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    const root = rootRef.current
    const ring = ringRef.current
    const core = coreRef.current
    if (!fine || reduce || !root || !ring || !core) return

    document.documentElement.classList.add("has-cursor")

    let x = 0
    let y = 0
    let ringX = 0
    let ringY = 0
    let angle = 0
    let frame = 0
    let hovering = false
    let pressed = false
    let inside = false

    const placeCore = () => {
      const scale = pressed ? 0.62 : 1
      core.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%) rotate(45deg) scale(${scale})`
    }

    const tick = () => {
      frame = 0
      ringX += (x - ringX) * 0.2
      ringY += (y - ringY) * 0.2
      angle += (x - ringX) * 0.15
      angle *= 0.9
      const scale = hovering ? 1.45 : 1
      ring.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%) rotate(${angle}deg) scale(${scale})`
      if (inside) frame = requestAnimationFrame(tick)
    }

    const onMove = (event: PointerEvent) => {
      if (event.pointerType && event.pointerType !== "mouse") return
      x = event.clientX
      y = event.clientY
      placeCore()

      const target = event.target instanceof Element ? event.target : null
      const field = Boolean(target?.closest(FIELD))
      const nextHover = Boolean(target?.closest(INTERACTIVE))
      if (nextHover !== hovering) {
        hovering = nextHover
        root.dataset.hover = nextHover ? "true" : "false"
      }
      root.classList.toggle("is-hidden", field)

      if (!inside) {
        inside = true
        ringX = x
        ringY = y
        root.classList.add("is-on")
      }
      if (!frame) frame = requestAnimationFrame(tick)
    }

    const onDown = () => {
      pressed = true
      placeCore()
    }
    const onUp = () => {
      pressed = false
      placeCore()
    }
    const onLeave = () => {
      inside = false
      root.classList.remove("is-on")
      if (frame) cancelAnimationFrame(frame)
      frame = 0
    }

    window.addEventListener("pointermove", onMove, { passive: true })
    window.addEventListener("pointerdown", onDown, { passive: true })
    window.addEventListener("pointerup", onUp, { passive: true })
    document.documentElement.addEventListener("pointerleave", onLeave)

    return () => {
      document.documentElement.classList.remove("has-cursor")
      window.removeEventListener("pointermove", onMove)
      window.removeEventListener("pointerdown", onDown)
      window.removeEventListener("pointerup", onUp)
      document.documentElement.removeEventListener("pointerleave", onLeave)
      if (frame) cancelAnimationFrame(frame)
    }
  }, [])

  return (
    <div ref={rootRef} className="site-cursor" aria-hidden>
      <div ref={ringRef} className="site-cursor-ring">
        <svg viewBox="0 0 64 64" className="size-full">
          <circle className="contour contour-ground" cx="32" cy="32" r="22" pathLength="100" />
          <circle className="contour contour-light" cx="32" cy="32" r="22" pathLength="100" />
          <circle className="contour contour-inner contour-ground" cx="32" cy="32" r="14" pathLength="100" />
          <circle className="contour contour-inner contour-light" cx="32" cy="32" r="14" pathLength="100" />
          <path className="contour-north" d="M32 7.5 V15" />
        </svg>
      </div>
      <div ref={coreRef} className="site-cursor-core" />
    </div>
  )
}
