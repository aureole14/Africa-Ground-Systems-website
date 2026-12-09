// Remplaçant de `@/lib/store` pour la vitrine statique (GitHub Pages).
// Activé par l'alias de next.config.ts quand STATIC_EXPORT=true. Le contenu
// (nom de l'entreprise, coordonnées…) est lu une fois, au moment du build,
// depuis data/content.json : sans serveur, il ne peut pas changer ensuite.
// Seul getSiteContent() est utilisé par les pages publiques.
import content from "@/data/content.json"
import { siteContentSchema, type SiteContent } from "@/lib/schema"

const siteContent = siteContentSchema.parse(content)

export async function getSiteContent(): Promise<SiteContent> {
  return siteContent
}
