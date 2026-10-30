"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { MenuIcon, SearchIcon, XIcon } from "lucide-react"
import { useEffect, useRef } from "react"
import { BrandLogo } from "@/components/brand-logo"
import { cn } from "@/lib/utils"

const links = [
  { href: "/", label: "Accueil" },
  { href: "/entreprise", label: "À propos" },
  { href: "/expertises", label: "Nos expertises" },
  { href: "/galerie", label: "Nos réalisations" },
  { href: "/#engagements", label: "Nos engagements" },
  { href: "/contact", label: "Contact" },
]

function closeMenu(node: HTMLElement) {
  node.closest("details")?.removeAttribute("open")
}

export function HeaderNav({ name: _name }: { name: string }) {
  const pathname = usePathname()
  const menuRef = useRef<HTMLDetailsElement>(null)
  const onHome = pathname === "/"

  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") menuRef.current?.removeAttribute("open")
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [])

  return (
    <header
      className={cn(
        "z-50 w-full",
        onHome
          ? "absolute inset-x-0 top-0 bg-transparent"
          : "sticky top-0 border-b border-ags-brown/8 bg-ags-cream/95 backdrop-blur-md",
      )}
    >
      <div className="mx-auto flex h-[5.25rem] max-w-[92rem] items-center gap-4 px-5 sm:px-8 lg:h-[5.75rem] lg:gap-6 lg:px-10">
        <BrandLogo compact variant={onHome ? "light" : "default"} className="shrink-0" />

        <nav
          className="ml-auto hidden items-center gap-4 lg:flex xl:gap-5"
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
                  "relative text-[0.84rem] font-medium whitespace-nowrap transition-colors xl:text-[0.9rem]",
                  onHome
                    ? "text-white/90 hover:text-white"
                    : "text-ags-brown/85 hover:text-ags-brown",
                  active &&
                    cn(
                      "font-semibold after:absolute after:-bottom-1.5 after:left-0 after:h-[2px] after:w-full after:rounded-full after:bg-ags-ochre",
                      onHome ? "text-white" : "text-ags-brown",
                    ),
                )}
              >
                {link.label}
              </Link>
            )
          })}
        </nav>

        <div className="flex shrink-0 items-center gap-2.5 sm:gap-3 lg:ml-1">
          <button
            type="button"
            className={cn(
              "hidden size-9 items-center justify-center transition md:inline-flex",
              onHome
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
            <span className={onHome ? "text-white/40" : "text-ags-brown/35"}>|</span>
            <button
              type="button"
              className={cn(
                "transition",
                onHome
                  ? "text-white/65 hover:text-white"
                  : "text-ags-brown/45 hover:text-ags-brown",
              )}
            >
              EN
            </button>
          </div>
          <Link
            href="/contact"
            className="hidden h-10 items-center rounded-full bg-ags-ochre px-4 text-[0.8rem] font-semibold text-white transition hover:bg-[#c77700] sm:inline-flex xl:h-11 xl:px-5 xl:text-sm"
          >
            Parlez de votre projet
          </Link>

          <details ref={menuRef} className="group lg:hidden">
            <summary
              className={cn(
                "flex size-10 cursor-pointer list-none items-center justify-center rounded-full marker:content-none [&::-webkit-details-marker]:hidden",
                onHome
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
                  className="mt-2 inline-flex h-11 items-center justify-center rounded-full bg-ags-ochre px-4 text-sm font-semibold text-white sm:hidden"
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
