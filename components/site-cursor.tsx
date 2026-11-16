"use client"

import { useEffect, useRef } from "react"

/**
 * Curseur « Monogramme vivant », inspiré de public/brand/logo-ags-mobile.png
 * (et de sa version claire logo-ags-mobile-light.png).
 *
 * - Le trapèze ocre suit exactement la souris : c'est le point de clic.
 * - Le cadre carré du monogramme le suit avec un léger retard.
 * - Au survol d'un lien, le « A » se révèle dans le cadre et le cadre se cale
 *   pour que le trapèze retrouve sa place à la base du « A » : le monogramme
 *   complet se reconstitue, en ocre et agrandi.
 * - Au clic, le trapèze se contracte.
 * - Version brune sur fond clair, version claire sur les vidéos et fonds sombres.
 *
 * Formes relevées sur le PNG d'origine (repère 152 × 152).
 */

const INTERACTIVE = "a, button, summary, label, [role='button'], [role='link']"
const FIELD = "input, textarea, select, [contenteditable='true']"

/** Décalage vertical du cadre au survol : centre du trapèze (y≈108) − centre du cadre (76), rapporté à 152. */
const HOVER_LIFT = (108 - 76) / 152
const HOVER_SCALE = 1.35

function parseColor(color: string) {
  const match = color.match(/rgba?\(([^)]+)\)/)
  if (!match) return null
  const [r, g, b, a = 1] = match[1].split(/[\s,/]+/).filter(Boolean).map(Number)
  return a < 0.5 ? null : { r, g, b }
}

/** Fond ocre (boutons principaux) : le trapèze et le cadre ocre y deviendraient invisibles. */
function isAccent({ r, g, b }: { r: number; g: number; b: number }) {
  return Math.abs(r - 218) + Math.abs(g - 133) + Math.abs(b - 0) < 90
}

function luminance(rgb: { r: number; g: number; b: number }) {
  const { r, g, b } = rgb
  const lin = (c: number) => {
    const v = c / 255
    return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4
  }
  return 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b)
}

/**
 * « light » (version claire) sur vidéo/fond sombre, « dark » (version brune)
 * sur fond clair, « accent » sur fond ocre (cadre et trapèze passent en brun).
 */
function variantFor(target: Element | null, x: number, y: number): "light" | "dark" | "accent" {
  for (let el: Element | null = target; el; el = el.parentElement) {
    // Header fixe transparent : le fond réel est ce qui se trouve dessous (vidéo, section).
    if (el.tagName === "HEADER" && !parseColor(getComputedStyle(el).backgroundColor)) {
      const below = document.elementsFromPoint(x, y).find((node) => !node.closest("header, .site-cursor"))
      return below ? variantFor(below, x, y) : "dark"
    }
    const rgb = parseColor(getComputedStyle(el).backgroundColor)
    if (rgb) {
      if (isAccent(rgb)) return "accent"
      return luminance(rgb) < 0.45 ? "light" : "dark"
    }
    if (el.getAttribute("data-header") === "overlay") return "light"
  }
  return "dark"
}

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
    let lastTarget: Element | null = null
    let variantChecked = false
    let size = 0

    const placeCore = () => {
      const scale = (pressed ? 0.62 : 1) * (hovering ? 1.27 : 1)
      core.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%) scale(${scale})`
    }

    const tick = () => {
      frame = 0
      if (!variantChecked) {
        variantChecked = true
        const next = variantFor(lastTarget, x, y)
        if (root.dataset.variant !== next) root.dataset.variant = next
      }
      if (!size) size = ring.offsetWidth || 44
      const lift = hovering ? HOVER_LIFT * size * HOVER_SCALE : 0
      ringX += (x - ringX) * 0.2
      ringY += (y - lift - ringY) * 0.2
      angle += (x - ringX) * 0.06
      angle *= 0.85
      const scale = hovering ? HOVER_SCALE : 1
      ring.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%) rotate(${angle}deg) scale(${scale})`
      if (inside) frame = requestAnimationFrame(tick)
    }

    const onMove = (event: PointerEvent) => {
      if (event.pointerType && event.pointerType !== "mouse") return
      x = event.clientX
      y = event.clientY

      const target = event.target instanceof Element ? event.target : null
      if (target !== lastTarget) {
        lastTarget = target
        variantChecked = false
      }
      const field = Boolean(target?.closest(FIELD))
      const nextHover = Boolean(target?.closest(INTERACTIVE))
      if (nextHover !== hovering) {
        hovering = nextHover
        root.dataset.hover = nextHover ? "true" : "false"
      }
      root.classList.toggle("is-hidden", field)
      placeCore()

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
    <div ref={rootRef} className="site-cursor" data-variant="dark" aria-hidden>
      <div ref={ringRef} className="site-cursor-ring">
        <svg viewBox="0 0 152 152" className="size-full overflow-visible">
          {/* Cadre carré du monogramme */}
          <rect className="cursor-frame" x="2.5" y="2.5" width="147" height="147" />
          {/* « A » du monogramme, révélé au survol */}
          <polygon className="cursor-a" points="27,119 66,31 88,31 126,119 107,119 77,47 44,119" />
        </svg>
      </div>
      <div ref={coreRef} className="site-cursor-core">
        {/* Trapèze ocre du monogramme : point de clic */}
        <svg viewBox="56 97 39 22" className="size-full">
          <polygon points="66,97 88,97 95,119 56,119" />
        </svg>
      </div>
    </div>
  )
}
