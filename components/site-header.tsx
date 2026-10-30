import Link from "next/link"
import { MenuIcon, XIcon } from "lucide-react"
import { Suspense } from "react"
import { BrandLogo } from "@/components/brand-logo"
import { HeaderNav } from "@/components/header-nav"
import { getSiteContent } from "@/lib/store"

const links = [
  { href: "/", label: "Accueil" },
  { href: "/entreprise", label: "À propos" },
  { href: "/expertises", label: "Nos expertises" },
  { href: "/galerie", label: "Nos réalisations" },
  { href: "/#engagements", label: "Nos engagements" },
  { href: "/contact", label: "Contact" },
]

export function HeaderFallback() {
  return (
    <header className="absolute inset-x-0 top-0 z-50 bg-transparent">
      <div className="mx-auto flex h-[4.75rem] max-w-[92rem] items-center justify-between gap-6 px-5 sm:px-8 lg:h-[5.5rem] lg:px-10">
        <BrandLogo compact variant="light" />
        <nav className="hidden items-center gap-6 xl:flex" aria-label="Pages">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-ags-brown/80"
            >
              {link.label}
            </Link>
          ))}
        </nav>
        <details className="group xl:hidden">
          <summary className="flex size-10 cursor-pointer list-none items-center justify-center rounded-full bg-white/25 text-ags-brown backdrop-blur-sm marker:content-none [&::-webkit-details-marker]:hidden">
            <MenuIcon className="group-open:hidden" />
            <XIcon className="hidden group-open:block" />
            <span className="sr-only">Menu</span>
          </summary>
        </details>
      </div>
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
