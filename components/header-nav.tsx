"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { MenuIcon, XIcon } from "lucide-react"
import { useEffect, useState } from "react"
import { Container } from "@/components/container"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

const links = [
  { href: "/entreprise", label: "L'entreprise" },
  { href: "/expertises", label: "Expertises" },
  { href: "/galerie", label: "Galerie" },
  { href: "/contact", label: "Contact" },
]

export function HeaderNav({ name }: { name: string }) {
  const pathname = usePathname()
  const [open, setOpen] = useState(false)

  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(false)
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [])

  return (
    <header className="sticky top-0 z-40 border-b border-border/80 bg-background/90 backdrop-blur-md">
      <Container className="flex h-16 items-center justify-between gap-4">
        <Link
          href="/"
          onClick={() => setOpen(false)}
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
                onClick={() => setOpen(false)}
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
          <Link
            href="/admin"
            onClick={() => setOpen(false)}
            className="text-sm text-brass transition-colors hover:text-foreground"
          >
            Espace interne
          </Link>
        </nav>
        <Button
          type="button"
          variant="outline"
          size="icon"
          className="md:hidden"
          aria-expanded={open}
          aria-controls="menu-mobile"
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <XIcon /> : <MenuIcon />}
          <span className="sr-only">{open ? "Fermer le menu" : "Ouvrir le menu"}</span>
        </Button>
      </Container>
      {open ? (
        <nav
          id="menu-mobile"
          className="border-t border-border bg-background md:hidden"
          aria-label="Pages"
        >
          <Container className="grid gap-1 py-3">
            {links.map((link) => {
              const active = pathname === link.href
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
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
            <Link href="/admin" onClick={() => setOpen(false)} className="rounded-lg px-2 py-2 text-sm text-brass">
              Espace interne
            </Link>
          </Container>
        </nav>
      ) : null}
    </header>
  )
}
