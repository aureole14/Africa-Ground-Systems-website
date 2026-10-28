import Link from "next/link"
import { Suspense } from "react"
import { Container } from "@/components/container"
import { HeaderNav } from "@/components/header-nav"
import { getSiteContent } from "@/lib/store"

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
        </nav>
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
