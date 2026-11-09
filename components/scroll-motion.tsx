"use client"

import { useEffect } from "react"

export function ScrollMotion() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    if (CSS.supports("animation-timeline", "view()")) return

    const nodes = document.querySelectorAll<HTMLElement>("[data-motion]")
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue
          entry.target.setAttribute("data-shown", "true")
          observer.unobserve(entry.target)
        }
      },
      { threshold: 0.35, rootMargin: "0px 0px -8% 0px" },
    )
    nodes.forEach((node) => observer.observe(node))
    return () => observer.disconnect()
  }, [])

  return null
}
