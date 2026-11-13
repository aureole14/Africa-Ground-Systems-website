import { ContentError } from "@/lib/errors"

/**
 * Contrôle des pièces jointes reçues par les formulaires publics
 * (Contact et Candidatures).
 *
 * Le type réel est reconnu par la signature binaire du fichier, et non par
 * son nom. L'extension annoncée doit correspondre à ce type.
 *
 * Limite assumée : la signature prouve le format, pas l'innocuité du contenu.
 * Un PDF, un DOC (macros) ou un DWG peut être piégé tout en étant « valide ».
 * Les fichiers ne sont donc jamais ouverts, convertis ni affichés par le site :
 * ils sont stockés hors du dossier public et téléchargés uniquement par un
 * administrateur, en pièce jointe. Une analyse antivirus (voir
 * scanAttachment) est requise avant la mise en production.
 */

import {
  APPLICATION_ATTACHMENT_KINDS,
  CONTACT_ATTACHMENT_KINDS,
  extensionKind,
  MAX_APPLICATION_FILE_BYTES,
  MAX_CONTACT_ATTACHMENT_BYTES,
  MB,
  type AttachmentKind,
} from "@/lib/upload-limits"

export {
  APPLICATION_ATTACHMENT_KINDS,
  CONTACT_ATTACHMENT_KINDS,
  extensionKind,
  MAX_APPLICATION_FILE_BYTES,
  MAX_CONTACT_ATTACHMENT_BYTES,
  type AttachmentKind,
}

export const ATTACHMENT_LABELS: Record<AttachmentKind, string> = {
  pdf: "PDF",
  doc: "Word (DOC)",
  docx: "Word (DOCX)",
  dwg: "Plan AutoCAD (DWG)",
  jpg: "Image JPG",
  png: "Image PNG",
}

function startsWith(bytes: Uint8Array, signature: number[], offset = 0) {
  if (bytes.length < offset + signature.length) return false
  return signature.every((value, index) => bytes[offset + index] === value)
}

function containsAscii(bytes: Uint8Array, text: string) {
  return Buffer.from(bytes.buffer, bytes.byteOffset, bytes.byteLength).includes(text, 0, "latin1")
}

/** Reconnaît le format réel d'un fichier à partir de ses premiers octets. */
export function detectAttachmentKind(bytes: Uint8Array): AttachmentKind | null {
  // %PDF-
  if (startsWith(bytes, [0x25, 0x50, 0x44, 0x46, 0x2d])) return "pdf"
  // PNG
  if (startsWith(bytes, [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a])) return "png"
  // JPEG
  if (startsWith(bytes, [0xff, 0xd8, 0xff])) return "jpg"
  // Conteneur OLE2 (Word 97-2003)
  if (startsWith(bytes, [0xd0, 0xcf, 0x11, 0xe0, 0xa1, 0xb1, 0x1a, 0xe1])) return "doc"
  // Archive ZIP contenant un document Word (Office Open XML)
  if (
    startsWith(bytes, [0x50, 0x4b, 0x03, 0x04]) &&
    containsAscii(bytes, "[Content_Types].xml") &&
    containsAscii(bytes, "word/")
  ) {
    return "docx"
  }
  // AutoCAD : en-tête « AC10xx » (versions R13 à 2018+)
  if (bytes.length >= 6 && /^AC10[1-3]\d$/.test(Buffer.from(bytes.subarray(0, 6)).toString("latin1"))) {
    return "dwg"
  }
  return null
}

/** Nom d'origine conservé pour l'affichage : sans chemin ni caractères de contrôle. */
export function cleanOriginalName(fileName: string) {
  const base = fileName.split(/[\\/]/).pop() ?? ""
  const cleaned = base
    .normalize("NFC")
    .replace(/[\u0000-\u001f\u007f"<>|*?:]/g, "")
    .trim()
    .slice(-120)
  return cleaned || "piece-jointe"
}

export type CheckedAttachment = {
  kind: AttachmentKind
  bytes: Uint8Array
  originalName: string
  size: number
}

/**
 * Vérifie une pièce jointe. Retourne null si aucun fichier n'a été choisi.
 * Lève une ContentError avec un message destiné à l'utilisateur sinon.
 */
export async function checkAttachment(
  value: FormDataEntryValue | null,
  options: { label: string; accepted: AttachmentKind[]; maxBytes: number },
): Promise<CheckedAttachment | null> {
  if (value === null || typeof value === "string") return null
  if (value.size === 0 && !value.name) return null

  const { label, accepted, maxBytes } = options
  const formats = accepted.map((kind) => kind.toUpperCase()).join(", ")

  if (value.size === 0) throw new ContentError(`${label} est vide.`)
  if (value.size > maxBytes) {
    throw new ContentError(`${label} dépasse la taille maximale de ${Math.round(maxBytes / MB)} Mo.`)
  }

  const declared = extensionKind(value.name)
  if (!declared || !accepted.includes(declared)) {
    throw new ContentError(`${label} : format non accepté. Formats acceptés : ${formats}.`)
  }

  const bytes = new Uint8Array(await value.arrayBuffer())
  const detected = detectAttachmentKind(bytes)
  if (!detected || detected !== declared) {
    throw new ContentError(
      `${label} : le contenu du fichier ne correspond pas à son extension. Formats acceptés : ${formats}.`,
    )
  }

  await scanAttachment(bytes, detected)

  return { kind: detected, bytes, originalName: cleanOriginalName(value.name), size: bytes.byteLength }
}

/**
 * Point d'intégration de l'analyse antivirus.
 * TODO(production) : brancher un antivirus (ex. ClamAV via clamd, ou le service
 * d'analyse de l'hébergeur retenu) et lever une ContentError si le fichier est
 * signalé. Tant que ce n'est pas fait, les fichiers sont marqués « non analysés »
 * dans l'administration.
 */
export async function scanAttachment(_bytes: Uint8Array, _kind: AttachmentKind): Promise<void> {
  return
}

export const ANTIVIRUS_ENABLED = false
