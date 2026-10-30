import Link from "next/link"
import { connection } from "next/server"
import { BrandLogo } from "@/components/brand-logo"
import { Container } from "@/components/container"
import { readContent } from "@/lib/store"

const links = [
  { href: "/entreprise", label: "À propos" },
  { href: "/expertises", label: "Nos expertises" },
  { href: "/galerie", label: "Nos réalisations" },
  { href: "/contact", label: "Contact" },
]

export async function SiteFooter() {
  await connection()
  const content = await readContent()
  const year = new Date().getFullYear()
  const { company } = content

  return (
    <footer className="mt-auto bg-ags-brown text-ags-cream">
      <Container className="grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-4">
        <div className="lg:col-span-2">
          <div className="brightness-110 contrast-125 invert-0">
            <BrandLogo />
          </div>
          <p className="mt-5 max-w-md text-sm leading-6 text-ags-cream/80">
            {company.tagline}
          </p>
        </div>
        <div>
          <p className="text-xs tracking-[0.16em] text-ags-ochre uppercase">Pages</p>
          <ul className="mt-4 grid gap-2 text-sm">
            {links.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="hover:underline">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="text-xs tracking-[0.16em] text-ags-ochre uppercase">Contact</p>
          <ul className="mt-4 grid gap-2 text-sm text-ags-cream/85">
            {company.email ? (
              <li>
                <a href={`mailto:${company.email}`} className="hover:underline">
                  {company.email}
                </a>
              </li>
            ) : null}
            {company.phone ? (
              <li>
                <a href={`tel:${company.phone.replace(/\s/g, "")}`} className="hover:underline">
                  {company.phone}
                </a>
              </li>
            ) : null}
            {company.address ? <li>{company.address}</li> : null}
            {!company.email && !company.phone && !company.address ? (
              <li>Coordonnées à publier depuis l&apos;espace interne.</li>
            ) : null}
          </ul>
        </div>
      </Container>
      <div className="border-t border-ags-cream/15">
        <Container className="flex flex-col gap-2 py-4 text-xs text-ags-cream/70 sm:flex-row sm:justify-between">
          <p>
            © {year} {company.name}
          </p>
          <Link href="/admin" className="hover:underline">
            Espace interne
          </Link>
        </Container>
      </div>
    </footer>
  )
}

export function FooterFallback() {
  return <div className="h-64 bg-ags-brown" aria-hidden="true" />
}
