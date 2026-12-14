"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { MenuIcon, SearchIcon, XIcon } from "lucide-react"
import { useEffect, useRef, useState } from "react"
import { BrandLogo } from "@/components/brand-logo"
import { mainNavLinks } from "@/lib/navigation"
import { cn } from "@/lib/utils"

// Liste de liens partagée (header, menu mobile, footer) : voir lib/navigation.ts
const links = mainNavLinks

type HeaderTone = "clear" | "dark" | "solid"

function toneOf(value: string | undefined): HeaderTone {
  if (value === "solid") return "solid"
  if (value === "dark") return "dark"
  return "clear"
}

function closeMenu(node: HTMLElement) {
  node.closest("details")?.removeAttribute("open")
}

export function HeaderNav({ name: _name }: { name: string }) {
  const pathname = usePathname()
  const headerRef = useRef<HTMLElement>(null)
  const menuRef = useRef<HTMLDetailsElement>(null)
  const onHome = pathname === "/"
  // Toutes les pages publiques s'ouvrent sur une image ou une vidéo : le header
  // démarre transparent puis prend sa couleur selon la zone survolée :
  // data-header="overlay" → transparent, "dark" → brun flouté, "solid" → crème.
  const [tone, setTone] = useState<HeaderTone>("clear")
  const light = tone !== "solid"
  // Accueil : la barre se cache en descendant et réapparaît en remontant.
  const [hidden, setHidden] = useState(false)

  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") menuRef.current?.removeAttribute("open")
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [])

  useEffect(() => {
    let frame = 0
    let lastY = window.scrollY

    const update = () => {
      frame = 0
      const header = headerRef.current
      const height = header?.offsetHeight ?? 92
      // Zones relues à chaque calcul : la page affichée peut changer (navigation).
      // Ligne de lecture fixe (bas de la barre visible), même quand elle est masquée.
      const zones = document.querySelectorAll<HTMLElement>("[data-header]")
      const line = height + 2
      // Hors zone : brun flouté sur l'accueil (dont le pied de page), crème ailleurs.
      let next: HeaderTone = onHome ? "dark" : "solid"
      for (const zone of zones) {
        const rect = zone.getBoundingClientRect()
        if (rect.top <= line && rect.bottom > line) {
          next = toneOf(zone.dataset.header)
          break
        }
      }
      setTone((current) => (current === next ? current : next))

      if (!onHome) {
        setHidden(false)
        return
      }
      const y = window.scrollY
      const delta = y - lastY
      const keepVisible =
        y < height ||
        menuRef.current?.open === true ||
        (header?.contains(document.activeElement) ?? false)
      if (keepVisible || delta < -8) {
        setHidden(false)
        lastY = y
      } else if (delta > 8) {
        setHidden(true)
        lastY = y
      }
    }

    const onScroll = () => {
      if (frame) return
      frame = requestAnimationFrame(update)
    }

    update()
    // Seconde lecture une fois la nouvelle page peinte.
    const late = requestAnimationFrame(update)
    window.addEventListener("scroll", onScroll, { passive: true })
    window.addEventListener("resize", onScroll)
    return () => {
      cancelAnimationFrame(frame)
      cancelAnimationFrame(late)
      window.removeEventListener("scroll", onScroll)
      window.removeEventListener("resize", onScroll)
    }
  }, [onHome, pathname])

  return (
    <header
      ref={headerRef}
      onFocus={() => setHidden(false)}
      className={cn(
        "fixed inset-x-0 top-0 z-50 w-full transition-[background-color,border-color,transform] duration-300 motion-reduce:transition-none",
        tone === "clear" && "border-b border-transparent bg-transparent",
        tone === "dark" && "border-b border-white/10 bg-[#371b02]/85 backdrop-blur-md",
        tone === "solid" && "border-b border-ags-brown/8 bg-ags-cream/95 backdrop-blur-md",
        hidden && "-translate-y-full",
      )}
    >
      <div className="mx-auto flex h-[5.25rem] max-w-[92rem] items-center gap-4 px-5 sm:px-8 lg:h-[5.75rem] lg:gap-4 lg:px-10 xl:gap-6 lg:max-[1099px]:gap-3">
        <BrandLogo compact variant={light ? "light" : "default"} className="shrink-0" />

        <nav
          className="ml-auto hidden items-center gap-2.5 lg:flex lg:max-[1099px]:gap-1.5 xl:gap-5"
          aria-label="Pages"
        >
          {links.map((link) => {
            const active =
              link.href === "/"
                ? pathname === "/"
                : link.href.startsWith("/#")
                  ? false
                  : pathname === link.href || pathname.startsWith(`${link.href}/`)
            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "relative text-[0.76rem] font-medium whitespace-nowrap transition-colors xl:text-[0.9rem]",
                  light
                    ? "text-white/90 hover:text-white"
                    : "text-ags-brown/85 hover:text-ags-brown",
                  active &&
                    cn(
                      "font-semibold after:absolute after:-bottom-1.5 after:left-0 after:h-[2px] after:w-full after:rounded-full after:bg-ags-ochre",
                      light ? "text-white" : "text-ags-brown",
                    ),
                )}
              >
                {link.label}
              </Link>
            )
          })}
        </nav>

        <div className="ml-auto flex shrink-0 items-center gap-2.5 sm:gap-3 lg:ml-1 lg:gap-2 lg:max-[1099px]:gap-1.5 xl:gap-3">
          <button
            type="button"
            className={cn(
              "hidden size-9 items-center justify-center transition md:inline-flex",
              light
                ? "text-white/85 hover:text-white"
                : "text-ags-brown/75 hover:text-ags-brown",
            )}
            aria-label="Rechercher"
          >
            <SearchIcon className="size-5" strokeWidth={1.75} />
          </button>
          <div
            className="hidden items-center gap-1 text-sm font-semibold tracking-wide md:flex"
            aria-label="Langue"
          >
            <span className="text-ags-ochre">FR</span>
            <span className={light ? "text-white/40" : "text-ags-brown/35"}>|</span>
            <button
              type="button"
              className={cn(
                "transition",
                light
                  ? "text-white/65 hover:text-white"
                  : "text-ags-brown/45 hover:text-ags-brown",
              )}
            >
              EN
            </button>
          </div>
          <Link
            href="/contact"
            className="btn-primary-ags hidden h-10 items-center rounded-full px-4 text-[0.8rem] sm:inline-flex lg:max-[1099px]:px-3 xl:h-11 xl:px-5 xl:text-sm"
          >
            Parlez de votre projet
          </Link>

          <details ref={menuRef} className="group lg:hidden">
            <summary
              className={cn(
                "flex size-10 cursor-pointer list-none items-center justify-center rounded-full marker:content-none [&::-webkit-details-marker]:hidden",
                light
                  ? "bg-white/20 text-white backdrop-blur-sm"
                  : "border border-ags-brown/15 bg-white/70 text-ags-brown",
              )}
              aria-controls="menu-mobile"
            >
              <MenuIcon className="group-open:hidden" />
              <XIcon className="hidden group-open:block" />
              <span className="sr-only">Menu</span>
            </summary>
            <nav
              id="menu-mobile"
              className="absolute inset-x-0 top-full border-t border-ags-brown/10 bg-ags-cream/98 shadow-lg backdrop-blur-md"
              aria-label="Pages"
            >
              <div className="mx-auto grid max-w-[92rem] gap-1 px-5 py-3 sm:px-8 lg:px-10">
                {links.map((link) => {
                  const active =
                    link.href === "/"
                      ? pathname === "/"
                      : !link.href.startsWith("/#") &&
                        (pathname === link.href || pathname.startsWith(`${link.href}/`))
                  return (
                    <Link
                      key={link.href}
                      href={link.href}
                      onClick={(event) => closeMenu(event.currentTarget)}
                      aria-current={active ? "page" : undefined}
                      className={cn(
                        "rounded-xl px-3 py-2.5 text-sm font-medium text-ags-brown/80",
                        active && "bg-ags-ochre/15 text-ags-brown",
                      )}
                    >
                      {link.label}
                    </Link>
                  )
                })}
                <Link
                  href="/contact"
                  onClick={(event) => closeMenu(event.currentTarget)}
                  className="btn-primary-ags mt-2 inline-flex h-11 items-center justify-center rounded-full px-4 text-sm sm:hidden"
                >
                  Parlez de votre projet
                </Link>
              </div>
            </nav>
          </details>
        </div>
      </div>
    </header>
  )
}
