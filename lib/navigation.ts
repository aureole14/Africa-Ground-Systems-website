/**
 * Navigation unique du site public.
 * Utilisée par le header (desktop et mobile), le footer et les pages
 * intérieures issues du projet AI Studio.
 */

export type NavLink = { href: string; label: string }

export const mainNavLinks: NavLink[] = [
  { href: "/", label: "Accueil" },
  { href: "/a-propos", label: "À propos" },
  { href: "/expertises", label: "Nos expertises" },
  { href: "/realisations", label: "Nos réalisations" },
  { href: "/engagements", label: "Nos engagements" },
  { href: "/carrieres", label: "Carrières" },
  { href: "/contact", label: "Contact" },
]

/**
 * Identifiants de page de l'ancienne application AI Studio (navigation
 * par état React), traduits en routes Next.js.
 */
export type NavPage =
  | "accueil"
  | "a-propos"
  | "expertises"
  | "realisations"
  | "engagements"
  | "recrutement"
  | "contact"

export const routeFor: Record<NavPage, string> = {
  accueil: "/",
  "a-propos": "/a-propos",
  expertises: "/expertises",
  realisations: "/realisations",
  engagements: "/engagements",
  recrutement: "/carrieres",
  contact: "/contact",
}

export function isActivePath(pathname: string, href: string) {
  if (href === "/") return pathname === "/"
  return pathname === href || pathname.startsWith(`${href}/`)
}
