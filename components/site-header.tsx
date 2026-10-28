import Link from "next/link"
import { MenuIcon, XIcon } from "lucide-react"
import { Suspense } from "react"
import { Container } from "@/components/container"
import { HeaderNav } from "@/components/header-nav"
import { buttonVariants } from "@/components/ui/button"
import { getSiteContent } from "@/lib/store"
import { cn } from "@/lib/utils"

const links = [
  { href: "/entreprise", label: "L'entreprise" },
  { href: "/expertises", label: "Expertises" },
  { href: "/galerie", label: "Galerie" },
  { href: "/contact", label: "Contact" },
]

export function HeaderFallback({ name = "AGS" }: { name?: string }) {
  return (
    <header className="sticky top-0 z-40 border-b border-border/80 bg-background/90 backdrop-blur-md">
      <Container className="flex h-16 items-center justify-between gap-4">
          <Link href="/" className="font-heading text-xl tracking-[0.18em]">
          {name}
        </Link>
        <nav className="hidden items-center gap-6 md:flex" aria-label="Pages">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm text-muted-foreground"
            >
              {link.label}
            </Link>
          ))}
          <Link href="/admin" className="text-sm text-brass">
            Espace interne
          </Link>
        </nav>
        <details className="group md:hidden">
          <summary
            className={cn(
              buttonVariants({ variant: "outline", size: "icon" }),
              "size-11 cursor-pointer list-none marker:content-none [&::-webkit-details-marker]:hidden",
            )}
          >
            <MenuIcon className="group-open:hidden" />
            <XIcon className="hidden group-open:block" />
            <span className="sr-only">Menu</span>
          </summary>
          <nav
            className="absolute inset-x-0 top-16 border-t border-border bg-background"
            aria-label="Pages"
          >
            <Container className="grid gap-1 py-3">
              {links.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="rounded-lg px-2 py-2 text-sm text-muted-foreground"
                >
                  {link.label}
                </Link>
              ))}
              <Link href="/admin" className="rounded-lg px-2 py-2 text-sm text-brass">
                Espace interne
              </Link>
            </Container>
          </nav>
        </details>
      </Container>
    </header>
  )
}

export function SiteHeader() {
  return (
    <Suspense fallback={<HeaderFallback />}>
      <SiteHeaderLive />
    </Suspense>
  )
}

async function SiteHeaderLive() {
  const content = await getSiteContent()
  return <HeaderNav name={content.company.name} />
}
