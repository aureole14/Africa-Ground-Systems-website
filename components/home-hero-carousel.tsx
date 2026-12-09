"use client"

import { assetPath } from "@/lib/asset-path"
import Link from "next/link"
import { useEffect, useRef, useState } from "react"
import { cn } from "@/lib/utils"

export type HeroSlide = {
  id: string
  step: string
  title: string
  eyebrow: string
  subtitle: string
  video: string
  poster: string
  href: string
}

const BLEND = 0.34

function weight(index: number, exact: number, count: number) {
  if (index === count - 1) {
    const start = index - BLEND
    if (exact <= start) return 0
    if (exact >= index) return 1
    return (exact - start) / BLEND
  }
  if (exact < index) {
    const start = index - BLEND
    if (exact <= start) return 0
    return (exact - start) / BLEND
  }
  if (exact < index + 1 - BLEND) return 1
  if (exact >= index + 1) return 0
  return (index + 1 - exact) / BLEND
}

export function HomeHeroCarousel({ slides }: { slides: HeroSlide[] }) {
  const trackRef = useRef<HTMLElement>(null)
  const barRef = useRef<HTMLSpanElement>(null)
  const videosRef = useRef<(HTMLVideoElement | null)[]>([])
  const loadedRef = useRef<boolean[]>([])
  const indexRef = useRef(0)
  const [index, setIndex] = useState(0)
  const [reduced, setReduced] = useState(false)

  function ensureLoaded(step: number) {
    const video = videosRef.current[step]
    const slide = slides[step]
    if (!video || !slide || loadedRef.current[step]) return
    loadedRef.current[step] = true
    video.src = assetPath(slide.video)
    video.load()
  }

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)")
    const apply = () => setReduced(query.matches)
    apply()
    query.addEventListener("change", apply)
    return () => query.removeEventListener("change", apply)
  }, [])

  useEffect(() => {
    ensureLoaded(0)
    ensureLoaded(1)
    const first = videosRef.current[0]
    if (!first) return
    const play = () => void first.play().catch(() => undefined)
    if (first.readyState >= 2) play()
    else first.addEventListener("canplay", play, { once: true })
  }, [slides])

  useEffect(() => {
    if (!reduced) return
    slides.forEach((_, step) => {
      const video = videosRef.current[step]
      if (!video) return
      const active = step === index
      video.style.opacity = active ? "1" : "0"
      if (active) {
        ensureLoaded(step)
        void video.play().catch(() => undefined)
      } else {
        video.pause()
      }
    })
  }, [reduced, index, slides])

  useEffect(() => {
    if (reduced) return
    const track = trackRef.current
    if (!track) return

    let frame = 0
    let scrollable = 1
    let height = 1

    const measure = () => {
      height = track.offsetHeight
      scrollable = Math.max(1, height - window.innerHeight)
    }

    const update = () => {
      frame = 0
      const top = track.getBoundingClientRect().top
      const scrolled = Math.min(Math.max(-top, 0), scrollable)
      const progress = scrolled / scrollable
      if (barRef.current) barRef.current.style.transform = `scaleX(${progress})`

      const exact = Math.min(progress * slides.length, slides.length - 0.001)
      const offscreen = top > window.innerHeight || top + height < 0
      let dominant = 0
      let best = -1

      for (let step = 0; step < slides.length; step += 1) {
        const video = videosRef.current[step]
        if (!video) continue
        const amount = offscreen ? 0 : weight(step, exact, slides.length)
        video.style.opacity = amount.toFixed(3)
        if (amount > 0.04) ensureLoaded(step)
        if (amount > best) {
          best = amount
          dominant = step
        }
        if (offscreen || amount < 0.04) {
          if (!video.paused) video.pause()
        } else if (video.paused) {
          void video.play().catch(() => undefined)
        }
      }

      if (dominant + 1 < slides.length) ensureLoaded(dominant + 1)
      if (dominant !== indexRef.current) {
        indexRef.current = dominant
        setIndex(dominant)
      }
    }

    const onScroll = () => {
      if (frame) return
      frame = requestAnimationFrame(update)
    }
    const onResize = () => {
      measure()
      onScroll()
    }

    measure()
    update()
    window.addEventListener("scroll", onScroll, { passive: true })
    window.addEventListener("resize", onResize)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener("scroll", onScroll)
      window.removeEventListener("resize", onResize)
    }
  }, [reduced, slides])

  function goTo(step: number) {
    if (reduced) {
      indexRef.current = step
      setIndex(step)
      return
    }
    const track = trackRef.current
    if (!track) return
    const scrollable = Math.max(0, track.offsetHeight - window.innerHeight)
    const top = track.getBoundingClientRect().top + window.scrollY
    window.scrollTo({ top: top + (step / slides.length) * scrollable + 8, behavior: "smooth" })
  }

  const slide = slides[index]

  return (
    <section
      ref={trackRef}
      aria-label="Parcours des expertises"
      data-header="overlay"
      className={cn("relative bg-ags-brown", reduced && "h-[100svh]")}
      style={reduced ? undefined : { height: `${slides.length * 100}svh` }}
    >
      <div className="sticky top-0 h-[100svh] overflow-hidden">
        {slides.map((item, step) => (
          <video
            key={item.id}
            ref={(node) => {
              videosRef.current[step] = node
            }}
            className={cn(
              "absolute inset-0 size-full object-cover object-center",
              step === 0 ? "opacity-100" : "opacity-0",
            )}
            muted
            loop
            playsInline
            preload="none"
            poster={assetPath(item.poster)}
            aria-hidden
          />
        ))}
        <div
          aria-hidden
          className="absolute inset-0 bg-gradient-to-r from-black/30 via-black/10 to-transparent"
        />
        <div
          aria-hidden
          className="absolute inset-0 bg-gradient-to-t from-ags-brown/55 via-ags-brown/10 to-transparent"
        />

        <div className="relative mx-auto flex h-full max-w-[92rem] flex-col px-5 pt-28 pb-36 sm:px-8 sm:pt-32 lg:px-10 lg:pt-36 lg:pb-40">
          <div key={slide.id} className="my-auto max-w-2xl motion-safe:animate-[ags-fade-up_0.4s_ease_both]">
            <p className="text-[0.7rem] font-semibold tracking-[0.22em] text-white/80 uppercase sm:text-xs">
              {slide.eyebrow}
            </p>
            <h1 className="mt-4 font-heading text-[2.35rem] leading-[1.08] font-bold text-balance text-white sm:text-5xl lg:text-[3.35rem]">
              {slide.title}
            </h1>
            <p className="mt-5 max-w-lg text-[0.95rem] leading-7 text-white/85 sm:text-base">
              {slide.subtitle}
            </p>
            <div className="mt-8">
              <Link
                href={slide.href}
                className="btn-primary-ags inline-flex h-11 items-center rounded-full px-5 text-sm"
              >
                Découvrir cette expertise
              </Link>
            </div>
          </div>

          <p className="pointer-events-none absolute right-10 bottom-36 hidden max-w-[13rem] text-right text-xs leading-5 text-white/75 lg:block">
            Des espaces durables pour les générations futures.
          </p>
        </div>

        <div className="absolute inset-x-0 bottom-0 z-10">
          <div className="mx-auto max-w-[92rem] px-5 pb-6 sm:px-8 lg:px-10 lg:pb-8">
            <div className="mx-auto w-full max-w-3xl">
              <div className="relative mb-4 h-px bg-white/25" aria-hidden>
                <span
                  ref={barRef}
                  className="absolute inset-y-0 left-0 w-full origin-left bg-ags-ochre"
                  style={{ transform: "scaleX(0)" }}
                />
              </div>
              <ol className="grid grid-cols-5 gap-1" aria-label="Avancement du parcours">
                {slides.map((item, step) => {
                  const current = step === index
                  const done = step < index
                  return (
                    <li key={item.id}>
                      <button
                        type="button"
                        onClick={() => goTo(step)}
                        aria-current={current ? "step" : undefined}
                        className="flex w-full flex-col items-center gap-1.5 text-center"
                      >
                        <span
                          className={cn(
                            "text-[0.65rem] font-semibold tracking-[0.16em]",
                            current ? "text-ags-ochre" : done ? "text-white" : "text-white/40",
                          )}
                        >
                          {String(step + 1).padStart(2, "0")}
                        </span>
                        <span
                          className={cn(
                            "text-[0.68rem] leading-tight sm:text-xs",
                            current ? "font-semibold text-white" : "text-white/55",
                          )}
                        >
                          {item.step}
                        </span>
                      </button>
                    </li>
                  )
                })}
              </ol>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
