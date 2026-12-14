"use client"

import { useEffect } from "react"

/**
 * Curseur AGS : le « A » du monogramme avec son trapèze ocre, incliné comme une
 * flèche système (images public/cursor/, dessinées par le navigateur : aucun
 * décalage, aucune animation, aucun cadre autour).
 *
 * Ce composant ne dessine rien : il choisit seulement la version du curseur
 * selon le fond survolé, via l'attribut data-cursor-tone sur <html> :
 * « sombre » (A brun) sur fond clair, « clair » (A crème) sur vidéo/fond sombre.
 * Liens et boutons : même « A », trapèze agrandi. Champs de saisie : barre de
 * texte. Écrans tactiles : non concernés (styles réservés à pointer: fine).
 */

function parseColor(color: string) {
  const match = color.match(/rgba?\(([^)]+)\)/)
  if (!match) return null
  const [r, g, b, a = 1] = match[1].split(/[\s,/]+/).filter(Boolean).map(Number)
  return a < 0.5 ? null : { r, g, b }
}

function luminance({ r, g, b }: { r: number; g: number; b: number }) {
  const lin = (c: number) => {
    const v = c / 255
    return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4
  }
  return 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b)
}

/** « clair » sur vidéo ou fond sombre (dont l'ocre des boutons), « sombre » sur fond clair. */
function toneFor(target: Element | null, x: number, y: number): "clair" | "sombre" {
  for (let el: Element | null = target; el; el = el.parentElement) {
    // Header fixe transparent : le fond réel est ce qui se trouve dessous (vidéo, section).
    if (el.tagName === "HEADER" && !parseColor(getComputedStyle(el).backgroundColor)) {
      const below = document.elementsFromPoint(x, y).find((node) => !node.closest("header"))
      return below ? toneFor(below, x, y) : "sombre"
    }
    const rgb = parseColor(getComputedStyle(el).backgroundColor)
    if (rgb) return luminance(rgb) < 0.45 ? "clair" : "sombre"
    const zone = el.getAttribute("data-header")
    if (zone === "overlay" || zone === "dark") return "clair"
  }
  return "sombre"
}

export function SiteCursor() {
  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches) return
    const html = document.documentElement
    html.dataset.cursorTone = "sombre"

    let lastTarget: Element | null = null
    let frame = 0
    let x = 0
    let y = 0

    const update = () => {
      frame = 0
      const tone = toneFor(lastTarget, x, y)
      if (html.dataset.cursorTone !== tone) html.dataset.cursorTone = tone
    }

    const onMove = (event: PointerEvent) => {
      if (event.pointerType && event.pointerType !== "mouse") return
      const target = event.target instanceof Element ? event.target : null
      x = event.clientX
      y = event.clientY
      // Le fond n'est réévalué que lorsqu'on change d'élément survolé.
      if (target === lastTarget) return
      lastTarget = target
      if (!frame) frame = requestAnimationFrame(update)
    }

    // Défilement sans bouger la souris : le fond sous le curseur change.
    const onScroll = () => {
      lastTarget = document.elementFromPoint(x, y)
      if (!frame) frame = requestAnimationFrame(update)
    }

    window.addEventListener("pointermove", onMove, { passive: true })
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => {
      window.removeEventListener("pointermove", onMove)
      window.removeEventListener("scroll", onScroll)
      if (frame) cancelAnimationFrame(frame)
      delete html.dataset.cursorTone
    }
  }, [])

  return null
}
