"use client"

import Image from "next/image"
import Link from "next/link"
import { PlayIcon } from "lucide-react"
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react"
import { cn } from "@/lib/utils"

export type HeroSlide = {
  id: string
  title: string
  eyebrow: string
  subtitle: string
  video: string
  poster: string
  href: string
}

const FADE_MS = 1400
const FADE_LEAD_S = 1.45

function waitForCanPlay(video: HTMLVideoElement) {
  if (video.readyState >= 3) return Promise.resolve()
  return new Promise<void>((resolve) => {
    const done = () => {
      video.removeEventListener("canplay", done)
      video.removeEventListener("loadeddata", done)
      resolve()
    }
    video.addEventListener("canplay", done)
    video.addEventListener("loadeddata", done)
  })
}

export function HomeHeroCarousel({ slides }: { slides: HeroSlide[] }) {
  const [index, setIndex] = useState(0)
  const [textIndex, setTextIndex] = useState(0)
  const [textVisible, setTextVisible] = useState(true)
  const [front, setFront] = useState<0 | 1>(0)
  const [opacity, setOpacity] = useState<[number, number]>([1, 0])

  const layer0 = useRef<HTMLVideoElement>(null)
  const layer1 = useRef<HTMLVideoElement>(null)
  const indexRef = useRef(0)
  const frontRef = useRef<0 | 1>(0)
  const busyRef = useRef(false)
  const mountedRef = useRef(true)

  // Synchronise les refs après chaque rendu validé (et non pendant le rendu).
  useLayoutEffect(() => {
    indexRef.current = index
    frontRef.current = front
  }, [index, front])

  const layers = useCallback(() => [layer0.current, layer1.current] as const, [])

  const loadSlide = useCallback(async (el: HTMLVideoElement, slide: HeroSlide) => {
    if (el.dataset.slideId === slide.id && el.readyState >= 2) return
    el.dataset.slideId = slide.id
    el.poster = slide.poster
    el.src = slide.video
    el.load()
    await waitForCanPlay(el)
  }, [])

  const preloadFollowing = useCallback(
    async (fromIndex: number, intoLayer: 0 | 1) => {
      const els = layers()
      const el = els[intoLayer]
      if (!el) return
      const next = slides[(fromIndex + 1) % slides.length]
      await loadSlide(el, next)
    },
    [layers, loadSlide, slides],
  )

  const crossfadeTo = useCallback(
    async (nextIndex: number) => {
      if (busyRef.current) return
      const target = ((nextIndex % slides.length) + slides.length) % slides.length
      if (target === indexRef.current) return

      const els = layers()
      const currentFront = frontRef.current
      const back: 0 | 1 = currentFront === 0 ? 1 : 0
      const frontEl = els[currentFront]
      const backEl = els[back]
      if (!frontEl || !backEl) return

      busyRef.current = true
      const slide = slides[target]

      try {
        await loadSlide(backEl, slide)
        backEl.currentTime = 0
        await backEl.play().catch(() => undefined)

        setTextVisible(false)

        if (currentFront === 0) setOpacity([0, 1])
        else setOpacity([1, 0])

        window.setTimeout(() => {
          if (!mountedRef.current) return
          setTextIndex(target)
          setTextVisible(true)
        }, FADE_MS * 0.45)

        window.setTimeout(() => {
          if (!mountedRef.current) return
          frontEl.pause()
          setIndex(target)
          setFront(back)
          indexRef.current = target
          frontRef.current = back
          void preloadFollowing(target, currentFront)
          busyRef.current = false
        }, FADE_MS)
      } catch {
        busyRef.current = false
      }
    },
    [layers, loadSlide, preloadFollowing, slides],
  )

  useEffect(() => {
    mountedRef.current = true
    const el0 = layer0.current
    const el1 = layer1.current
    if (!el0 || !el1) return

    void (async () => {
      await loadSlide(el0, slides[0])
      await el0.play().catch(() => undefined)
      await loadSlide(el1, slides[1 % slides.length])
    })()

    return () => {
      mountedRef.current = false
    }
  }, [loadSlide, slides])

  const onTimeUpdate = useCallback(
    (layer: 0 | 1) => {
      if (layer !== frontRef.current || busyRef.current) return
      const el = layers()[layer]
      if (!el || !Number.isFinite(el.duration) || el.duration === 0) return
      const remaining = el.duration - el.currentTime
      if (remaining <= FADE_LEAD_S) {
        void crossfadeTo(indexRef.current + 1)
      }
    },
    [crossfadeTo, layers],
  )

  const onEnded = useCallback(
    (layer: 0 | 1) => {
      if (layer !== frontRef.current || busyRef.current) return
      void crossfadeTo(indexRef.current + 1)
    },
    [crossfadeTo],
  )

  const slide = slides[textIndex]

  return (
    <section className="relative isolate min-h-[100svh] overflow-hidden bg-ags-brown">
      <div className="absolute inset-0">
        <video
          ref={layer0}
          className="absolute inset-0 size-full object-cover object-center"
          muted
          playsInline
          preload="auto"
          aria-hidden
          style={{
            opacity: opacity[0],
            transition: `opacity ${FADE_MS}ms ease-in-out`,
          }}
          onTimeUpdate={() => onTimeUpdate(0)}
          onEnded={() => onEnded(0)}
        />
        <video
          ref={layer1}
          className="absolute inset-0 size-full object-cover object-center"
          muted
          playsInline
          preload="auto"
          aria-hidden
          style={{
            opacity: opacity[1],
            transition: `opacity ${FADE_MS}ms ease-in-out`,
          }}
          onTimeUpdate={() => onTimeUpdate(1)}
          onEnded={() => onEnded(1)}
        />
        <div
          aria-hidden
          className="absolute inset-0 bg-gradient-to-r from-black/50 via-black/20 to-transparent"
        />
        <div
          aria-hidden
          className="absolute inset-0 bg-gradient-to-t from-ags-brown/95 via-ags-brown/25 to-transparent"
        />
      </div>

      <div className="relative mx-auto flex min-h-[100svh] max-w-[92rem] flex-col px-5 pt-28 pb-44 sm:px-8 sm:pt-32 lg:px-10 lg:pt-36 lg:pb-48">
        <div
          className={cn(
            "my-auto max-w-2xl transition-all duration-700 ease-out",
            textVisible ? "translate-y-0 opacity-100" : "translate-y-1 opacity-0",
          )}
        >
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
              className="inline-flex h-11 items-center rounded-full bg-ags-ochre px-5 text-sm font-semibold text-white transition hover:bg-[#c77700]"
            >
              Découvrir cette expertise
            </Link>
          </div>
        </div>

        <p className="pointer-events-none absolute right-8 bottom-52 hidden max-w-[13rem] text-right text-xs leading-5 text-white/75 lg:block">
          Des espaces durables pour les générations futures.
        </p>

        <div className="absolute inset-x-0 bottom-0 z-10">
          <div className="mx-auto max-w-[92rem] px-5 sm:px-8 lg:px-10">
            <div className="relative flex items-end gap-5 pb-5 lg:pb-6">
              <ul className="mx-auto grid w-full max-w-5xl flex-1 grid-cols-2 gap-2 sm:grid-cols-3 md:grid-cols-5 md:gap-2.5">
                {slides.map((item, i) => {
                  const active = i === index
                  return (
                    <li key={item.id}>
                      <button
                        type="button"
                        onClick={() => void crossfadeTo(i)}
                        aria-current={active ? "true" : undefined}
                        aria-label={`Afficher ${item.title}`}
                        className={cn(
                          "group relative block w-full aspect-[16/11] overflow-hidden rounded-lg shadow-[0_8px_20px_rgba(0,0,0,0.22)] ring-1 transition",
                          active ? "ring-white/70" : "ring-white/10 hover:ring-white/35",
                        )}
                      >
                        <Image
                          src={item.poster}
                          alt=""
                          fill
                          sizes="(min-width:768px) 17vw, 45vw"
                          className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                        />
                        <div
                          aria-hidden
                          className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent"
                        />
                        <span className="absolute inset-0 flex items-center justify-center">
                          <span
                            className={cn(
                              "inline-flex size-8 items-center justify-center rounded-full border text-white backdrop-blur-[2px] transition sm:size-9",
                              active
                                ? "border-white/80 bg-ags-ochre/90"
                                : "border-white/55 bg-black/20",
                            )}
                          >
                            <PlayIcon className="size-3.5 fill-white sm:size-4" />
                          </span>
                        </span>
                        <span className="absolute inset-x-2 bottom-2.5 text-center text-[0.68rem] leading-tight font-semibold text-balance text-white sm:bottom-3 sm:text-[0.75rem]">
                          {item.title}
                        </span>
                        {active ? (
                          <span
                            aria-hidden
                            className="absolute -bottom-px left-1/2 h-0.5 w-8 -translate-x-1/2 rounded-full bg-white"
                          />
                        ) : null}
                      </button>
                    </li>
                  )
                })}
              </ul>
              <p
                aria-hidden
                className="mb-8 hidden shrink-0 text-[0.65rem] font-semibold tracking-[0.28em] text-white/70 uppercase [writing-mode:vertical-rl] rotate-180 xl:block"
              >
                {String(index + 1).padStart(2, "0")} / {String(slides.length).padStart(2, "0")}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
