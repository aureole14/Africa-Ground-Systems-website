"use client"

import { assetPath } from "@/lib/asset-path"
import Image from "next/image"
import Link from "next/link"
import { useLayoutEffect, useRef } from "react"
import { Droplets, Sprout, Tractor, Trees, Trophy, type LucideIcon } from "lucide-react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { cn } from "@/lib/utils"

gsap.registerPlugin(ScrollTrigger)

type Tone = "sport" | "paysage" | "environnement" | "vegetal" | "equipements"

const poles: {
  id: string
  label: string
  href: string
  photo: string
  icon: LucideIcon
  x: string
  y: string
  photoSide: "up" | "down" | "left" | "right"
  tone: Tone
  float: string
}[] = [
  {
    id: "sport",
    label: "Sport",
    href: "/expertises#infrastructures-sportives",
    photo: "/images/preview-infrastructures-sportives.jpg",
    icon: Trophy,
    x: "50%",
    y: "18%",
    photoSide: "up",
    tone: "sport",
    float: "0s",
  },
  {
    id: "paysage",
    label: "Paysage",
    href: "/expertises#paysage-espaces-verts",
    photo: "/images/preview-paysage-espaces-verts.jpg",
    icon: Trees,
    x: "22%",
    y: "42%",
    photoSide: "left",
    tone: "paysage",
    float: "-1.1s",
  },
  {
    id: "environnement",
    label: "Environnement",
    href: "/expertises#environnement-hydraulique",
    photo: "/images/preview-environnement-hydraulique.jpg",
    icon: Droplets,
    x: "78%",
    y: "42%",
    photoSide: "right",
    tone: "environnement",
    float: "-2.2s",
  },
  {
    id: "vegetal",
    label: "Génie végétal",
    href: "/expertises#pepiniere-genie-vegetal",
    photo: "/images/preview-pepiniere-genie-vegetal.jpg",
    icon: Sprout,
    x: "30%",
    y: "76%",
    photoSide: "down",
    tone: "vegetal",
    float: "-3s",
  },
  {
    id: "equipements",
    label: "Équipements",
    href: "/expertises#materiels-equipements",
    photo: "/images/preview-materiels-equipements.jpg",
    icon: Tractor,
    x: "70%",
    y: "76%",
    photoSide: "down",
    tone: "equipements",
    float: "-4.1s",
  },
]

const roots = [
  "M50 40 C47 30 55 22 50 14",
  "M43 44 C32 40 22 48 17 40",
  "M57 44 C68 40 78 50 83 40",
  "M46 52 C40 62 32 70 31 75",
  "M54 52 C60 62 68 70 69 75",
]

const topo = [
  "M-40 180 C 180 90, 420 250, 760 150 S 1200 80, 1520 190",
  "M-60 340 C 220 250, 480 420, 820 300 S 1260 240, 1540 360",
  "M-40 560 C 260 470, 540 650, 900 520 S 1280 470, 1520 590",
  "M120 40 C 280 140, 460 20, 700 110 S 1120 40, 1360 130",
  "M80 780 C 320 680, 640 860, 980 740 S 1320 700, 1500 800",
]

function RevealLine({ text, className }: { text: string; className?: string }) {
  const words = text.split(" ")
  return (
    <span className={cn("block", className)}>
      {words.map((word, index) => (
        <span key={`${word}-${index}`} className="inline-block overflow-hidden align-bottom">
          <span className="reveal-word inline-block">{word}</span>
          {index < words.length - 1 ? "\u00A0" : null}
        </span>
      ))}
    </span>
  )
}

export function AboutEarth() {
  const sectionRef = useRef<HTMLElement>(null)

  useLayoutEffect(() => {
    const root = sectionRef.current
    if (!root) return

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    const desktop = window.matchMedia("(min-width: 1024px)").matches
    let removeScroll: (() => void) | undefined
    const context = gsap.context(() => {
      if (reduce) {
        gsap.set(".pole-in, .earth-core-in, .glass-panel", { opacity: 1, y: 0, scale: 1 })
        gsap.set(".reveal-word", { y: 0 })
        gsap.set(".root-line, .topo-line", { strokeDashoffset: 0 })
        return
      }

      const timeline = gsap.timeline({ paused: true })
      if (desktop) {
        timeline.fromTo(".about-zoom", { scale: 1.06 }, { scale: 1, duration: 2.4, ease: "power1.out" }, 0)
      }
      gsap.set(".reveal-word", { y: 90 })
      timeline.to(".reveal-word", { y: 0, duration: 0.9, stagger: 0.07, ease: "power3.out" }, 0)
      timeline.to(".topo-line", { strokeDashoffset: 0, duration: 2.4, stagger: 0.1, ease: "power1.out" }, 0)
      timeline.fromTo(
        ".earth-core-in",
        { opacity: 0, scale: 0.7 },
        { opacity: 1, scale: 1, duration: 0.95, ease: "power3.out" },
        0.2,
      )
      timeline.to(".root-line", { strokeDashoffset: 0, duration: 2.5, stagger: 0.22, ease: "power2.inOut" }, 0.4)
      timeline.fromTo(
        ".pole-in",
        { opacity: 0, y: 26, scale: 0.84 },
        { opacity: 1, y: 0, scale: 1, duration: 0.75, stagger: 0.16, ease: "power3.out" },
        0.85,
      )
      timeline.fromTo(
        ".glass-panel",
        { opacity: 0, y: 32 },
        { opacity: 1, y: 0, duration: 0.85, stagger: 0.16, ease: "power3.out" },
        1.75,
      )
      let played = false
      const play = () => {
        if (played) return
        played = true
        timeline.play(0)
      }
      ScrollTrigger.create({
        trigger: root,
        start: "top 85%",
        once: true,
        onEnter: play,
      })
      const onScroll = () => {
        if (root.getBoundingClientRect().top < window.innerHeight * 0.92) {
          play()
          window.removeEventListener("scroll", onScroll)
        }
      }
      window.addEventListener("scroll", onScroll, { passive: true })
      onScroll()
      removeScroll = () => window.removeEventListener("scroll", onScroll)
    }, root)

    return () => {
      removeScroll?.()
      context.revert()
    }
  }, [])

  return (
    <section
      ref={sectionRef}
      id="a-propos"
      aria-labelledby="a-propos-titre"
      data-header="overlay"
      className="about-earth relative isolate min-h-[100svh] text-[#fff6e2]"
    >
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="about-zoom absolute inset-0 origin-center">
          <Image
            src={assetPath("/images/preview-infrastructures-sportives.jpg")}
            alt=""
            fill
            sizes="100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(48,24,2,0.78),rgba(81,42,3,0.38)_46%,rgba(48,24,2,0.7))]" />
        </div>
      </div>

      <svg
        aria-hidden
        className="pointer-events-none absolute inset-0 h-full w-full"
        viewBox="0 0 1440 900"
        preserveAspectRatio="xMidYMid slice"
      >
        {topo.map((d) => (
          <path key={d} className="topo-line" d={d} pathLength={1} vectorEffect="non-scaling-stroke" />
        ))}
      </svg>

      <div className="relative z-10 mx-auto flex min-h-[100svh] max-w-[92rem] flex-col justify-center px-5 py-12 sm:px-8 lg:px-10 lg:py-14">
        <div className="text-center">
          <p className="text-xs font-semibold tracking-[0.28em] text-[#da8500] uppercase">À propos</p>
          <h2
            id="a-propos-titre"
            className="mx-auto mt-3 max-w-6xl font-heading text-[clamp(2.5rem,6.2vw,5.4rem)] leading-[0.9] text-[#fff6e2]"
          >
            <RevealLine text="UNE SEULE TERRE." />
            <RevealLine
              text="DES EXPERTISES COMPLÉMENTAIRES."
              className="mt-3 text-[clamp(0.95rem,1.8vw,1.45rem)] tracking-[0.14em] text-[#da8500]"
            />
          </h2>
          <p className="mt-5 font-script text-3xl text-[#fff6e2]/90 sm:text-4xl">Tout commence par le sol</p>
        </div>

        <div className="orbit mx-auto mt-8 w-full max-w-5xl lg:mt-28">
          <div className="pointer-events-none absolute top-[46%] left-1/2 hidden size-64 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(218,133,0,0.28),transparent_68%)] lg:block" />

          <div className="earth-core relative z-20 mb-2 lg:mb-0">
            <div className="earth-core-in flex flex-col items-center">
              <div className="relative grid size-28 place-items-center sm:size-32">
                <span className="core-ring absolute -inset-3 rounded-full border border-dashed border-[#da8500]/70" />
                <span className="core-ring-reverse absolute -inset-6 rounded-full border border-[#fff6e2]/25" />
                <span className="relative grid size-24 place-items-center overflow-hidden rounded-full border border-white/30 bg-[#512a03]/80 shadow-[0_0_40px_rgba(218,133,0,0.28)] sm:size-28 lg:bg-[#512a03]/55 lg:backdrop-blur-md">
                  <Image
                    src={assetPath("/brand/logo-ags-mobile-light.png")}
                    alt=""
                    width={153}
                    height={153}
                    className="size-16 object-contain sm:size-[4.5rem]"
                  />
                </span>
              </div>
              <p className="mt-3 text-center text-[0.68rem] font-semibold tracking-[0.28em] text-[#fff6e2]">
                AFRICA
                <br />
                GROUND SYSTEM
              </p>
            </div>
          </div>

          <svg
            aria-hidden
            className="pointer-events-none absolute inset-0 hidden h-full w-full lg:block"
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
          >
            {roots.map((d) => (
              <path key={d} className="root-line" d={d} pathLength={1} vectorEffect="non-scaling-stroke" />
            ))}
          </svg>

          {poles.map((pole) => (
            <div
              key={pole.id}
              className="pole z-10"
              data-tone={pole.tone}
              style={{ ["--x" as string]: pole.x, ["--y" as string]: pole.y }}
            >
              <div className="pole-in">
                <div className="pole-float" style={{ animationDelay: pole.float }}>
                  <Link href={pole.href} className="pole-link group">
                    <span className={cn("pole-photo", `is-${pole.photoSide}`)}>
                      <Image
                        src={assetPath(pole.photo)}
                        alt=""
                        fill
                        sizes="(min-width: 1024px) 180px, 100vw"
                        className="object-cover"
                      />
                    </span>
                    <span className="pole-card">
                      {pole.tone === "environnement" ? <span className="liquid pointer-events-none absolute inset-0" /> : null}
                      <span className="pole-mark relative grid size-10 shrink-0 place-items-center rounded-full border border-[#da8500]/55 bg-[#512a03]/70 text-[#da8500]">
                        <pole.icon className="size-4" strokeWidth={1.5} />
                      </span>
                      <span className="relative text-left text-[0.78rem] font-semibold tracking-[0.14em] text-[#fff6e2] uppercase">
                        {pole.label}
                      </span>
                    </span>
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mx-auto mt-8 grid w-full max-w-5xl gap-4 lg:mt-6 lg:grid-cols-2">
          <article className="glass-panel px-6 py-6 sm:px-8">
            <p className="text-xs font-semibold tracking-[0.22em] text-[#da8500] uppercase">Mission</p>
            <p className="mt-3 font-heading text-[clamp(1.6rem,2.4vw,2.15rem)] leading-[1.15] text-[#fff6e2]">
              Façonner les sols,
              <br />
              valoriser les espaces
              <br />
              et accompagner
              <br />
              des projets durables.
            </p>
          </article>
          <article className="glass-panel px-6 py-6 sm:px-8 lg:text-right">
            <p className="text-xs font-semibold tracking-[0.22em] text-[#da8500] uppercase">Vision</p>
            <p className="mt-3 font-heading text-[clamp(1.6rem,2.4vw,2.15rem)] leading-[1.15] text-[#fff6e2]">
              Devenir une référence
              <br />
              africaine dans les solutions
              <br />
              liées au sol, au végétal
              <br />
              et à l&apos;aménagement.
            </p>
          </article>
        </div>

        <Link
          href="/a-propos"
          className="mx-auto mt-8 text-sm font-semibold text-[#fff6e2]/80 underline-offset-4 hover:text-[#da8500] hover:underline"
        >
          Découvrir l&apos;entreprise
        </Link>
      </div>
    </section>
  )
}
