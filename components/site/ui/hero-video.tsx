"use client"

import { assetPath } from "@/lib/asset-path"
import { useEffect, useLayoutEffect, useRef } from "react"

type HeroVideoProps = {
  src: string
  poster: string
  className?: string
}

type NetworkInformation = { saveData?: boolean }

/**
 * Vidéo d'ambiance des héros (pages issues d'AI Studio).
 * Même rendu que la balise <video autoPlay loop muted> d'origine, avec :
 * - affichage immédiat de l'image d'aperçu et préchargement limité aux métadonnées ;
 * - lecture seulement quand la vidéo est visible à l'écran ;
 * - image fixe seule si l'utilisateur demande moins d'animations ou d'économiser ses données ;
 * - mise en pause quand la page est masquée par la navigation (Next.js conserve les pages quittées).
 */
export function HeroVideo({ src, poster, className }: HeroVideoProps) {
  const videoRef = useRef<HTMLVideoElement>(null)

  useEffect(() => {
    const video = videoRef.current
    if (!video) return

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    const saveData = Boolean(
      (navigator as Navigator & { connection?: NetworkInformation }).connection?.saveData,
    )
    if (reduceMotion || saveData) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          if (!video.currentSrc) {
            video.src = assetPath(src)
            video.load()
          }
          void video.play().catch(() => undefined)
        } else {
          video.pause()
        }
      },
      { threshold: 0.05 },
    )
    observer.observe(video)
    return () => observer.disconnect()
  }, [src])

  // Page masquée (navigation) : on coupe la lecture, la position est conservée.
  useLayoutEffect(() => {
    const video = videoRef.current
    return () => {
      video?.pause()
    }
  }, [])

  return (
    <video
      ref={videoRef}
      loop
      muted
      playsInline
      preload="metadata"
      poster={assetPath(poster)}
      className={className}
    />
  )
}
