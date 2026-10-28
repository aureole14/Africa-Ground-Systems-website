import Link from "next/link"
import { connection } from "next/server"
import { Container } from "@/components/container"
import { readContent } from "@/lib/store"

const links = [
  { href: "/entreprise", label: "L'entreprise" },
  { href: "/expertises", label: "Expertises" },
  { href: "/galerie", label: "Galerie" },
  { href: "/contact", label: "Contact" },
]

export async function SiteFooter() {
  await connection()
  const content = await readContent()
  const year = new Date().getFullYear()
  const { company } = content

  return (
    <footer className="mt-auto bg-primary text-primary-foreground">
      <Container className="grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-4">
        <div className="lg:col-span-2">
          <p className="font-heading text-2xl tracking-[0.16em]">{company.name}</p>
          <p className="mt-4 max-w-md text-sm leading-6 text-primary-foreground/80">
            {company.tagline}
          </p>
        </div>
        <div>
          <p className="text-xs tracking-[0.16em] text-brass uppercase">Pages</p>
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
          <p className="text-xs tracking-[0.16em] text-brass uppercase">Contact</p>
          <ul className="mt-4 grid gap-2 text-sm text-primary-foreground/85">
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
              <li>Coordonnées à publier depuis l'espace interne.</li>
            ) : null}
          </ul>
        </div>
      </Container>
      <div className="border-t border-primary-foreground/15">
        <Container className="flex flex-col gap-2 py-4 text-xs text-primary-foreground/70 sm:flex-row sm:justify-between">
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
  return <div className="h-64 bg-primary" aria-hidden="true" />
}
