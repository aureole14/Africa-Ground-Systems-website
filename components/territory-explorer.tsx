"use client"

import { assetPath } from "@/lib/asset-path"
import Image from "next/image"
import Link from "next/link"
import { useEffect, useLayoutEffect, useRef, useState } from "react"
import { AnimatePresence, motion } from "framer-motion"
import { ChevronLeft, Satellite, X } from "lucide-react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import {
  africaPath,
  constellation,
  countries,
  countryCount,
  countryMaps,
  countryShapes,
  madagascarPath,
  ringSize,
  territoryTotal,
  type City,
  type Country,
  type Project,
} from "@/components/territory-data"
import { cn } from "@/lib/utils"

gsap.registerPlugin(ScrollTrigger)

type Level = "continent" | "country" | "city"
type Selection = { project: Project; place: string }

export function TerritoryExplorer() {
  const rootRef = useRef<HTMLElement>(null)
  const stageRef = useRef<HTMLDivElement>(null)
  const reducedRef = useRef(false)
  const [level, setLevel] = useState<Level>("continent")
  const [country, setCountry] = useState<Country | null>(null)
  const [city, setCity] = useState<City | null>(null)
  const [selection, setSelection] = useState<Selection | null>(null)
  const [night, setNight] = useState(false)
  const [ready, setReady] = useState(false)

  useEffect(() => {
    window.dispatchEvent(new Event("scroll"))
  }, [night])
  const [hoveredCity, setHoveredCity] = useState<City | null>(null)
  const [hoveredProject, setHoveredProject] = useState<Project | null>(null)
  const [reduced, setReduced] = useState(false)

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)")
    const apply = () => {
      reducedRef.current = query.matches
      setReduced(query.matches)
    }
    apply()
    query.addEventListener("change", apply)
    return () => query.removeEventListener("change", apply)
  }, [])

  useLayoutEffect(() => {
    const root = rootRef.current
    if (!root) return
    if (reducedRef.current) {
      setReady(true)
      return
    }

    let played = false
    const context = gsap.context(() => {
      const timeline = gsap.timeline({
        paused: true,
        onComplete: () => setReady(true),
      })
      timeline.fromTo(
        ".territory-draw",
        { strokeDashoffset: 1 },
        { strokeDashoffset: 0, duration: 1.7, ease: "power1.inOut", stagger: 0.08 },
      )
      timeline.fromTo(".territory-fill", { opacity: 0 }, { opacity: 1, duration: 0.7 }, 0.55)
      timeline.fromTo(
        ".territory-cluster",
        { opacity: 0, scale: 0.72 },
        { opacity: 1, scale: 1, duration: 0.5, stagger: 0.12, ease: "power3.out" },
        0.85,
      )

      const play = () => {
        if (played) return
        played = true
        timeline.play(0)
      }

      ScrollTrigger.create({
        trigger: root,
        start: "top 78%",
        once: true,
        onEnter: play,
      })
      if (root.getBoundingClientRect().top < window.innerHeight * 0.86) play()
    }, root)

    return () => context.revert()
  }, [])

  useEffect(() => {
    if (!selection) return
    const html = document.documentElement
    const previous = html.style.overflow
    html.style.overflow = "hidden"
    return () => {
      html.style.overflow = previous
    }
  }, [selection])

  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      if (event.key !== "Escape") return
      if (selection) {
        setSelection(null)
        return
      }
      if (level === "city") {
        setCity(null)
        setLevel("country")
        setHoveredProject(null)
        return
      }
      if (level === "country") {
        setCountry(null)
        setLevel("continent")
        setHoveredCity(null)
      }
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [level, selection])

  function travel(origin: { x: number; y: number }, apply: () => void) {
    const stage = stageRef.current
    if (!stage || reducedRef.current) {
      if (stage) gsap.set(stage, { clearProps: "all" })
      apply()
      return
    }
    gsap.killTweensOf(stage)
    gsap
      .timeline()
      .to(stage, {
        scale: 1.45,
        opacity: 0,
        duration: 0.48,
        ease: "power2.in",
        transformOrigin: `${origin.x}% ${origin.y}%`,
      })
      .add(apply)
      .set(stage, { scale: 1.16, opacity: 0, transformOrigin: "50% 50%" })
      .to(stage, { scale: 1, opacity: 1, duration: 0.55, ease: "power2.out", clearProps: "transform,opacity" })
  }

  function retreat(apply: () => void) {
    const stage = stageRef.current
    if (!stage || reducedRef.current) {
      if (stage) gsap.set(stage, { clearProps: "all" })
      apply()
      return
    }
    gsap.killTweensOf(stage)
    gsap
      .timeline()
      .to(stage, { scale: 0.94, opacity: 0, duration: 0.32, ease: "power2.in", transformOrigin: "50% 50%" })
      .add(apply)
      .set(stage, { scale: 1.08, opacity: 0 })
      .to(stage, { scale: 1, opacity: 1, duration: 0.42, ease: "power2.out", clearProps: "transform,opacity" })
  }

  function openCountry(next: Country) {
    travel({ x: next.x, y: next.y }, () => {
      setCountry(next)
      setCity(null)
      setHoveredCity(null)
      setLevel("country")
    })
  }

  function openCity(next: City) {
    travel(country ? stagePoint(country, next) : { x: next.x, y: next.y }, () => {
      setCity(next)
      setHoveredProject(null)
      setLevel("city")
    })
  }

  function goContinent() {
    retreat(() => {
      setCountry(null)
      setCity(null)
      setHoveredCity(null)
      setLevel("continent")
    })
  }

  function goCountry() {
    retreat(() => {
      setCity(null)
      setHoveredProject(null)
      setLevel("country")
    })
  }

  const place = country && city ? `${city.name}, ${country.name}` : ""

  return (
    <section
      ref={rootRef}
      id="realisations"
      aria-labelledby="realisations-titre"
      data-header={night ? "overlay" : "solid"}
      className={cn(
        "territory relative overflow-hidden text-[#512a03]",
        ready && "is-ready",
        night && "is-night text-[#fff6e2]",
      )}
    >
      <div className="pointer-events-none absolute inset-0 territory-sky" aria-hidden />
      <TopoLines />

      <div className="relative mx-auto grid max-w-[92rem] items-start gap-10 px-5 pt-28 pb-16 sm:px-8 lg:grid-cols-[minmax(16rem,0.82fr)_minmax(0,1.18fr)] lg:gap-12 lg:px-10 lg:pt-32 lg:pb-20">
        <div>
          <p className="text-[0.7rem] font-semibold tracking-[0.22em] text-[#da8500] uppercase">
            {territoryTotal} projets · {countries.length} pays
          </p>
          <h2
            id="realisations-titre"
            className="mt-3 font-heading text-4xl leading-[1.02] text-inherit sm:text-5xl lg:text-[3.15rem]"
          >
            Notre empreinte sur le territoire
          </h2>
          <p className="mt-3 font-script text-[1.7rem] text-inherit sm:text-[2rem]">
            Explorer les projets AGS
          </p>
          <div className="mt-6 flex min-h-10 flex-wrap items-center gap-2 text-sm">
            {level !== "continent" ? (
              <button
                type="button"
                onClick={level === "city" ? goCountry : goContinent}
                className="territory-chip inline-flex items-center gap-1 rounded-full px-3 py-1.5"
              >
                <ChevronLeft className="size-4" />
                Retour
              </button>
            ) : (
              <span className="opacity-70">Choisissez un pays pour entrer dans le territoire.</span>
            )}
            {country ? (
              <button type="button" onClick={goContinent} className="text-[#da8500]">
                Afrique
              </button>
            ) : null}
            {country ? <span className="opacity-40">/</span> : null}
            {country ? (
              <button
                type="button"
                onClick={level === "city" ? goCountry : undefined}
                className="font-semibold"
              >
                {country.name}
              </button>
            ) : null}
            {city ? <span className="opacity-40">/</span> : null}
            {city ? <span>{city.name}</span> : null}
          </div>
          <button
            type="button"
            onClick={() => setNight((value) => !value)}
            aria-pressed={night}
            className="territory-chip mt-6 inline-flex h-11 items-center gap-2 rounded-full px-4 text-sm font-semibold"
          >
            <Satellite className="size-4" />
            {night ? "Vue terrain" : "Vue satellite"}
          </button>
        </div>

        <div className="territory-board relative mx-auto w-full max-w-[40rem]">
          <div ref={stageRef} className="relative aspect-[400/460] w-full">
            {level === "continent" ? (
              <Continent onOpen={openCountry} />
            ) : null}
            {level === "country" && country ? (
              <CountryView
                country={country}
                hovered={hoveredCity}
                onHover={setHoveredCity}
                onOpen={openCity}
              />
            ) : null}
            {level === "city" && city && country ? (
              <CityView
                city={city}
                country={country}
                hovered={hoveredProject}
                onHover={setHoveredProject}
                onOpen={(project) => setSelection({ project, place })}
              />
            ) : null}
          </div>
        </div>
      </div>

      <AnimatePresence>
        {selection ? (
          <ProjectPanel
            selection={selection}
            reduced={reduced}
            onClose={() => setSelection(null)}
          />
        ) : null}
      </AnimatePresence>
    </section>
  )
}

function TopoLines() {
  return (
    <svg className="pointer-events-none absolute inset-0 size-full opacity-40" viewBox="0 0 1440 900" aria-hidden>
      <path className="territory-draw territory-topo" pathLength={1} d="M-20 220C240 160 460 280 760 210C1040 146 1260 230 1480 170" />
      <path className="territory-draw territory-topo" pathLength={1} d="M-20 460C280 390 520 540 860 450C1120 386 1280 500 1480 430" />
      <path className="territory-draw territory-topo" pathLength={1} d="M-20 700C300 640 560 780 900 690C1160 630 1300 740 1480 680" />
    </svg>
  )
}

function Continent({ onOpen }: { onOpen: (country: Country) => void }) {
  return (
    <>
      <svg viewBox="0 0 400 460" className="absolute inset-0 size-full">
        <path className="territory-fill" d={africaPath} />
        <path className="territory-draw territory-coast" d={africaPath} pathLength={1} strokeLinejoin="round" />
        <path className="territory-draw territory-coast" d={madagascarPath} pathLength={1} strokeLinejoin="round" />
      </svg>
      {countries.map((country) => {
        const count = countryCount(country)
        const size = ringSize(count)
        return (
          <div
            key={country.id}
            className="territory-cluster absolute"
            style={{ left: `${country.x}%`, top: `${country.y}%` }}
          >
            <button
              type="button"
              onClick={() => onOpen(country)}
              className="cluster absolute top-0 left-0 -translate-x-1/2 -translate-y-1/2"
              style={{ width: size, height: size }}
              aria-label={`${country.name}, ${count} projets`}
            >
              <span className="cluster-ring" />
              <span className="cluster-core" />
            </button>
            <span
              className="pointer-events-none absolute left-1/2 w-max -translate-x-1/2 text-center"
              style={{ top: size / 2 + 8 }}
            >
              <span className="territory-label block text-[0.78rem] font-semibold">{country.name}</span>
              <span className="block text-[0.68rem] tracking-wide text-[#da8500]">{count} projets</span>
            </span>
          </div>
        )
      })}
    </>
  )
}

// Dimensions de la carte réelle d'un pays sur le plateau (en %), plateau au format 400/460.
const MAP_WIDTH = 80
const MAP_CENTER_Y = 56

/** Position d'une ville en % du plateau (les villes d'une carte réelle sont en % de la carte). */
function stagePoint(country: Country, city: City) {
  const map = countryMaps[country.id]
  if (!map) return { x: city.x, y: city.y }
  const height = MAP_WIDTH * (map.height / map.width) * (400 / 460)
  return {
    x: 50 - MAP_WIDTH / 2 + (city.x * MAP_WIDTH) / 100,
    y: MAP_CENTER_Y - height / 2 + (city.y * height) / 100,
  }
}

function CountryView({
  country,
  hovered,
  onHover,
  onOpen,
}: {
  country: Country
  hovered: City | null
  onHover: (city: City | null) => void
  onOpen: (city: City) => void
}) {
  const map = countryMaps[country.id]
  const shape = countryShapes[country.id]
  const pins = country.cities.map((item) => (
        <button
          key={item.id}
          type="button"
          className="city-pin absolute"
          style={{ left: `${item.x}%`, top: `${item.y}%` }}
          onMouseEnter={() => onHover(item)}
          onMouseLeave={() => onHover(null)}
          onFocus={() => onHover(item)}
          onBlur={() => onHover(null)}
          onClick={() => onOpen(item)}
          aria-label={`${item.name}, ${item.projects.length} projets`}
        >
          <span className="city-dot" />
          <span className="city-label">
            {item.name}
            <span> {item.projects.length}</span>
          </span>
        </button>
      ))

  return (
    <>
      {map ? (
        // Carte réelle : les villes sont placées en % de la carte elle-même.
        <div
          className="absolute left-1/2 -translate-x-1/2 -translate-y-1/2"
          style={{ top: `${MAP_CENTER_Y}%`, width: `${MAP_WIDTH}%`, aspectRatio: `${map.width} / ${map.height}` }}
        >
          <svg viewBox={`0 0 ${map.width} ${map.height}`} className="absolute inset-0 size-full" aria-hidden>
            <path d={map.path} className="territory-fill" />
            <path d={map.path} className="territory-coast" fill="none" strokeLinejoin="round" />
          </svg>
          <span className="territory-label pointer-events-none absolute right-[2%] -bottom-[4%] text-[0.7rem] italic opacity-60">
            Golfe de Guinée
          </span>
          {pins}
          {hovered ? <CityPreview city={hovered} /> : null}
        </div>
      ) : (
        <>
          <svg viewBox="0 0 200 250" className="absolute inset-[10%] h-[80%] w-[80%]">
            <path d={shape} className="territory-fill" />
            <path d={shape} className="territory-coast" fill="none" />
          </svg>
          {pins}
          {hovered ? <CityPreview city={hovered} /> : null}
        </>
      )}
      <p className="absolute top-0 left-0">
        <span className="territory-label block font-heading text-2xl sm:text-3xl">{country.name}</span>
        <span className="text-sm text-[#da8500]">{countryCount(country)} réalisations</span>
      </p>
    </>
  )
}

function CityPreview({ city }: { city: City }) {
  const project = city.projects[0]
  return (
    <div
      className="territory-card pointer-events-none absolute z-20 hidden w-36 overflow-hidden rounded-xl sm:block"
      style={{
        left: `min(${city.x}%, calc(100% - 9.5rem))`,
        top: `max(0.5rem, calc(${city.y}% - 7.5rem))`,
      }}
    >
      <div className="relative aspect-[16/10]">
        <Image src={assetPath(project.expertise.image)} alt="" fill sizes="144px" className="object-cover" />
      </div>
      <p className="px-2.5 py-2 text-xs font-semibold">{city.name}</p>
    </div>
  )
}

function CityView({
  city,
  country,
  hovered,
  onHover,
  onOpen,
}: {
  city: City
  country: Country
  hovered: Project | null
  onHover: (project: Project | null) => void
  onOpen: (project: Project) => void
}) {
  const points = constellation(city.projects.length)
  return (
    <>
      <div className="absolute top-1/2 left-1/2 w-max -translate-x-1/2 -translate-y-1/2 text-center">
        <p className="territory-label font-heading text-3xl">{city.name}</p>
        <p className="text-sm text-[#da8500]">
          {city.projects.length} projets · {country.name}
        </p>
      </div>
      {city.projects.map((project, index) => {
        const point = points[index]
        return (
          <button
            key={project.id}
            type="button"
            className="project-pin absolute -translate-x-1/2 -translate-y-1/2"
            style={{ left: `${point.x}%`, top: `${point.y}%` }}
            onMouseEnter={() => onHover(project)}
            onMouseLeave={() => onHover(null)}
            onFocus={() => onHover(project)}
            onBlur={() => onHover(null)}
            onClick={() => onOpen(project)}
            aria-label={project.name}
          />
        )
      })}
      {hovered ? <ProjectPreview project={hovered} /> : null}
    </>
  )
}

function ProjectPreview({ project }: { project: Project }) {
  return (
    <div className="territory-card pointer-events-none absolute bottom-2 left-1/2 z-20 hidden w-52 -translate-x-1/2 overflow-hidden rounded-2xl sm:block">
      <div className="relative aspect-[16/9]">
        <Image src={assetPath(project.expertise.image)} alt="" fill sizes="208px" className="object-cover" />
      </div>
      <div className="px-3 py-2.5">
        <p className="text-sm font-semibold">{project.name}</p>
        <p className="text-xs text-[#da8500]">
          {project.expertise.label} · {project.year}
        </p>
      </div>
    </div>
  )
}

function ProjectPanel({
  selection,
  reduced,
  onClose,
}: {
  selection: Selection
  reduced: boolean
  onClose: () => void
}) {
  const { project, place } = selection
  return (
    <motion.div
      className="fixed inset-0 z-[60]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="projet-ouvert"
      initial={reduced ? false : { opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={reduced ? undefined : { opacity: 0 }}
      transition={{ duration: 0.35 }}
    >
      <div className="absolute inset-0">
        <Image src={assetPath(project.expertise.image)} alt="" fill sizes="100vw" className="object-cover" priority />
        <video
          className="absolute inset-0 size-full object-cover"
          src={assetPath(project.expertise.video)}
          poster={assetPath(project.expertise.image)}
          autoPlay
          muted
          loop
          playsInline
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#fff6e2]/78 via-[#fff6e2]/28 to-transparent" />
      </div>
      <button
        type="button"
        onClick={onClose}
        className="absolute top-5 right-5 z-10 inline-flex size-11 items-center justify-center rounded-full border border-[#512a03]/20 bg-[#fff6e2]/90 text-[#512a03]"
        aria-label="Fermer le projet"
      >
        <X className="size-5" />
      </button>
      <motion.div
        className="territory-glass absolute inset-x-4 bottom-4 max-h-[78svh] overflow-auto rounded-3xl p-6 sm:inset-x-auto sm:top-1/2 sm:bottom-auto sm:left-8 sm:w-[26rem] sm:-translate-y-1/2 sm:p-8 lg:left-16"
        initial={reduced ? false : { y: 24, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.45, delay: 0.08 }}
      >
        <p className="text-[0.68rem] font-semibold tracking-[0.2em] text-[#da8500] uppercase">
          {project.expertise.label}
        </p>
        <h3 id="projet-ouvert" className="mt-3 font-heading text-4xl leading-none text-[#512a03]">
          {project.name}
        </h3>
        <dl className="mt-6 grid grid-cols-2 gap-x-4 gap-y-4 text-sm">
          <div>
            <dt className="text-[#512a03]/50">Lieu</dt>
            <dd>{place}</dd>
          </div>
          <div>
            <dt className="text-[#512a03]/50">Date</dt>
            <dd>{project.year}</dd>
          </div>
          <div>
            <dt className="text-[#512a03]/50">Surface</dt>
            <dd>{project.surface}</dd>
          </div>
          <div>
            <dt className="text-[#512a03]/50">Expertise</dt>
            <dd>{project.expertise.label}</dd>
          </div>
          <div className="col-span-2">
            <dt className="text-[#512a03]/50">Mission AGS</dt>
            <dd className="mt-1 leading-6 text-[#512a03]/90">{project.mission}</dd>
          </div>
        </dl>
        <Link
          href={project.expertise.href}
          className="btn-primary-ags mt-7 inline-flex h-11 items-center rounded-full px-5 text-sm"
        >
          Découvrir le projet
        </Link>
      </motion.div>
    </motion.div>
  )
}
