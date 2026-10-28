"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { MenuIcon, XIcon } from "lucide-react"
import { useEffect, useRef } from "react"
import { Container } from "@/components/container"
import { buttonVariants } from "@/components/ui/button"
import { cn } from "@/lib/utils"

const links = [
  { href: "/entreprise", label: "L'entreprise" },
  { href: "/expertises", label: "Expertises" },
  { href: "/galerie", label: "Galerie" },
  { href: "/contact", label: "Contact" },
]

function closeMenu(node: HTMLElement) {
  node.closest("details")?.removeAttribute("open")
}

export function HeaderNav({ name }: { name: string }) {
  const pathname = usePathname()
  const menuRef = useRef<HTMLDetailsElement>(null)

  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") menuRef.current?.removeAttribute("open")
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [])

  return (
    <header className="sticky top-0 z-40 border-b border-border/80 bg-background/90 backdrop-blur-md">
      <Container className="flex h-16 items-center justify-between gap-4">
        <Link
          href="/"
          onClick={(event) => closeMenu(event.currentTarget)}
          className={cn(
            "font-heading text-xl leading-none text-foreground",
            name.length <= 8 && "tracking-[0.18em]",
          )}
        >
          {name}
        </Link>
        <nav className="hidden items-center gap-6 md:flex" aria-label="Pages">
          {links.map((link) => {
            const active = pathname === link.href
            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "text-sm text-muted-foreground transition-colors hover:text-foreground",
                  active && "text-foreground",
                )}
              >
                {link.label}
              </Link>
            )
          })}
          <Link href="/admin" className="text-sm text-brass transition-colors hover:text-foreground">
            Espace interne
          </Link>
        </nav>
        <details ref={menuRef} className="group md:hidden">
          <summary
            className={cn(
              buttonVariants({ variant: "outline", size: "icon" }),
              "size-11 cursor-pointer list-none marker:content-none [&::-webkit-details-marker]:hidden",
            )}
            aria-controls="menu-mobile"
          >
            <MenuIcon className="group-open:hidden" />
            <XIcon className="hidden group-open:block" />
            <span className="sr-only">Menu</span>
          </summary>
          <nav
            id="menu-mobile"
            className="absolute inset-x-0 top-16 border-t border-border bg-background"
            aria-label="Pages"
          >
            <Container className="grid gap-1 py-3">
              {links.map((link) => {
                const active = pathname === link.href
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={(event) => closeMenu(event.currentTarget)}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "rounded-lg px-2 py-2 text-sm text-muted-foreground",
                      active && "bg-muted text-foreground",
                    )}
                  >
                    {link.label}
                  </Link>
                )
              })}
              <Link
                href="/admin"
                onClick={(event) => closeMenu(event.currentTarget)}
                className="rounded-lg px-2 py-2 text-sm text-brass"
              >
                Espace interne
              </Link>
            </Container>
          </nav>
        </details>
      </Container>
    </header>
  )
}
