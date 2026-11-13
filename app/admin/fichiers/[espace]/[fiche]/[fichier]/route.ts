import { isAdmin } from "@/lib/auth"
import { getPrivateFileStore } from "@/lib/private-files"
import { findAttachment } from "@/lib/store"

/**
 * Téléchargement d'une pièce jointe privée (message ou candidature).
 * Réservé à un administrateur connecté. Le fichier est toujours servi en
 * pièce jointe (jamais affiché dans le navigateur), avec un type neutre.
 */
export async function GET(
  _request: Request,
  ctx: RouteContext<"/admin/fichiers/[espace]/[fiche]/[fichier]">,
) {
  const noStore = { "Cache-Control": "private, no-store" }

  if (!(await isAdmin())) {
    return new Response("Accès réservé à l'administration.", { status: 403, headers: noStore })
  }

  const { espace, fiche, fichier } = await ctx.params
  if (
    (espace !== "messages" && espace !== "candidatures") ||
    !/^[a-z0-9-]{1,48}$/.test(fiche) ||
    !/^[a-f0-9]{32}$/.test(fichier)
  ) {
    return new Response("Fichier introuvable.", { status: 404, headers: noStore })
  }

  const attachment = await findAttachment(espace, fiche, fichier)
  if (!attachment) {
    return new Response("Fichier introuvable.", { status: 404, headers: noStore })
  }

  const bytes = await getPrivateFileStore().read(attachment.key)
  if (!bytes) {
    return new Response("Le fichier n'est plus disponible sur le serveur.", { status: 410, headers: noStore })
  }

  const asciiName = attachment.originalName.replace(/[^\x20-\x7e]/g, "_").replace(/["\\]/g, "_")
  return new Response(Buffer.from(bytes), {
    status: 200,
    headers: {
      ...noStore,
      "Content-Type": "application/octet-stream",
      "Content-Length": String(bytes.byteLength),
      "Content-Disposition": `attachment; filename="${asciiName}"; filename*=UTF-8''${encodeURIComponent(attachment.originalName)}`,
      "X-Content-Type-Options": "nosniff",
      "Content-Security-Policy": "default-src 'none'; sandbox",
      "Referrer-Policy": "no-referrer",
    },
  })
}
