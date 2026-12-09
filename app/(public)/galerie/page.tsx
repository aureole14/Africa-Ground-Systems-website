import type { Metadata } from "next"
import { LegacyRedirect } from "@/components/legacy-redirect"

// Ancienne adresse. Avec un serveur, la redirection permanente de next.config.ts
// s'applique avant cette page ; en vitrine statique, elle redirige côté navigateur.
export const metadata: Metadata = { robots: { index: false } }

export default function Page() {
  return <LegacyRedirect to="/realisations/" />
}
