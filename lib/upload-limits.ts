/**
 * Formats et tailles acceptés pour les pièces jointes.
 * Module sans dépendance Node : utilisé à la fois par le serveur
 * (lib/uploads.ts) et par les formulaires dans le navigateur.
 */

export type AttachmentKind = "pdf" | "doc" | "docx" | "dwg" | "jpg" | "png"

export const CONTACT_ATTACHMENT_KINDS: AttachmentKind[] = ["pdf", "doc", "docx", "dwg", "jpg", "png"]
export const APPLICATION_ATTACHMENT_KINDS: AttachmentKind[] = ["pdf", "doc", "docx"]

export const MB = 1024 * 1024
/** Pièce jointe du formulaire Contact (le formulaire annonce « max 25 Mo »). */
export const MAX_CONTACT_ATTACHMENT_BYTES = 25 * MB
/** CV et lettre de motivation (décision AGS : 5 Mo par fichier). */
export const MAX_APPLICATION_FILE_BYTES = 5 * MB

const EXTENSIONS: Record<string, AttachmentKind> = {
  pdf: "pdf",
  doc: "doc",
  docx: "docx",
  dwg: "dwg",
  jpg: "jpg",
  jpeg: "jpg",
  png: "png",
}

export function extensionKind(fileName: string): AttachmentKind | null {
  const match = /\.([a-z0-9]{2,5})$/i.exec(fileName.trim())
  return match ? (EXTENSIONS[match[1].toLowerCase()] ?? null) : null
}
