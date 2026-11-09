import Link from "next/link"
import { connection } from "next/server"
import { BrandLogo } from "@/components/brand-logo"
import { readContent } from "@/lib/store"

const links = [
  { href: "/entreprise", label: "À propos" },
  { href: "/expertises", label: "Nos expertises" },
  { href: "/galerie", label: "Nos réalisations" },
  { href: "/#engagements", label: "Nos engagements" },
  { href: "/contact", label: "Contact" },
]

export async function SiteFooter() {
  await connection()
  const content = await readContent()
  const year = new Date().getFullYear()
  const { company } = content

  return (
    <footer data-header="overlay" className="relative mt-auto overflow-hidden bg-ags-brown text-ags-cream">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-y-0 right-0 w-[48%] opacity-[0.1]"
        style={{
          backgroundImage:
            "repeating-linear-gradient(-35deg, transparent, transparent 12px, #da8500 12px, #da8500 13px)",
        }}
      />

      <div className="relative mx-auto max-w-[92rem] px-5 pt-14 pb-10 sm:px-8 lg:px-10 lg:pt-16 lg:pb-12">
        <div className="flex flex-col gap-10 lg:flex-row lg:items-center lg:justify-between lg:gap-8">
          <div className="max-w-sm">
            <BrandLogo variant="light" />
            <p className="mt-4 text-sm leading-6 text-ags-cream/75">{company.tagline}</p>
          </div>

          <nav
            className="flex flex-wrap items-center gap-x-5 gap-y-2 lg:justify-center"
            aria-label="Pied de page"
          >
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-ags-cream/85 transition-colors hover:text-ags-ochre"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="lg:shrink-0">
            <Link
              href="/contact"
              className="inline-flex h-11 items-center rounded-full bg-ags-ochre px-5 text-sm font-semibold text-white transition hover:bg-[#c77700]"
            >
              Parlez de votre projet
            </Link>
          </div>
        </div>

        <p className="font-script mt-12 text-center text-[1.85rem] leading-tight text-ags-cream/95 sm:mt-14 sm:text-3xl lg:text-[2.35rem]">
          La terre au cœur de nos projets
        </p>
      </div>

      <div className="relative border-t border-ags-cream/12">
        <div className="mx-auto flex max-w-[92rem] flex-col gap-2 px-5 py-4 text-xs text-ags-cream/60 sm:flex-row sm:items-center sm:justify-between sm:px-8 lg:px-10">
          <p>
            © {year} {company.name}
          </p>
          <Link href="/admin" className="transition-colors hover:text-ags-cream/90">
            Espace interne
          </Link>
        </div>
      </div>
    </footer>
  )
}

export function FooterFallback() {
  return <div className="h-56 bg-ags-brown" aria-hidden="true" />
}
