import { randomBytes } from "node:crypto"
import { mkdir, readFile, rename, rm, writeFile } from "node:fs/promises"
import path from "node:path"
import { connection } from "next/server"
import { ContentError } from "@/lib/errors"
import {
  imageExtension,
  isSafePhotoFilename,
  MAX_PHOTO_BYTES,
} from "@/lib/images"
import { moveItem } from "@/lib/order"
import { writePrivateJson } from "@/lib/admin-store"
import { getPrivateFileStore, storageQuotaBytes } from "@/lib/private-files"
import { privacyConfig } from "@/lib/privacy-config"
import { ANTIVIRUS_ENABLED, type CheckedAttachment } from "@/lib/uploads"
import {
  applicationSchema,
  applicationsSchema,
  companySchema,
  expertiseSchema,
  LIMITS,
  messageSchema,
  messagesSchema,
  photoSchema,
  siteContentSchema,
  valueSchema,
  type Application,
  type Attachment,
  type Company,
  type ContactMessage,
  type Expertise,
  type Photo,
  type SiteContent,
  type CompanyValue,
} from "@/lib/schema"

const dataDir = path.join(process.cwd(), "data")
const contentPath = path.join(dataDir, "content.json")
const messagesPath = path.join(dataDir, "messages.json")
const applicationsPath = path.join(dataDir, "applications.json")
const uploadsDir = path.join(process.cwd(), "public", "uploads")

let chain: Promise<void> = Promise.resolve()

function withLock<T>(task: () => Promise<T>) {
  const run = chain.then(task, task)
  chain = run.then(
    () => undefined,
    () => undefined,
  )
  return run
}

function createId(title: string) {
  const base = title
    .normalize("NFD")
    .replace(/\p{M}/gu, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 24)
  return `${base || "element"}-${randomBytes(3).toString("hex")}`
}

function uniqueId(title: string, existing: string[]) {
  for (let attempt = 0; attempt < 5; attempt += 1) {
    const id = createId(title)
    if (!existing.includes(id)) return id
  }
  throw new ContentError("Impossible de créer un identifiant. Réessayez.")
}

async function readJson(filePath: string) {
  const raw = await readFile(filePath, "utf8")
  try {
    return JSON.parse(raw) as unknown
  } catch {
    throw new ContentError(`Le fichier ${path.basename(filePath)} est illisible.`)
  }
}

export async function readContent(): Promise<SiteContent> {
  let parsed: unknown
  try {
    parsed = await readJson(contentPath)
  } catch (error) {
    if (error instanceof ContentError) throw error
    throw new ContentError("Le fichier data/content.json est introuvable.")
  }

  const result = siteContentSchema.safeParse(parsed)
  if (!result.success) {
    throw new ContentError("Le fichier data/content.json ne respecte pas le format attendu.")
  }
  return result.data
}

export async function getSiteContent() {
  await connection()
  return readContent()
}

async function writeContent(content: SiteContent) {
  const parsed = siteContentSchema.parse(content)
  await mkdir(dataDir, { recursive: true })
  const temporary = `${contentPath}.tmp`
  await writeFile(temporary, `${JSON.stringify(parsed, null, 2)}\n`, "utf8")
  await rename(temporary, contentPath)
}

export async function readMessages(): Promise<ContactMessage[]> {
  try {
    const parsed = await readJson(messagesPath)
    const result = messagesSchema.safeParse(parsed)
    if (!result.success) {
      throw new ContentError("Le fichier des messages est illisible.")
    }
    return result.data
  } catch (error) {
    if (error instanceof ContentError) throw error
    return []
  }
}

export async function getMessages() {
  await connection()
  return readMessages()
}

async function writeMessages(messages: ContactMessage[]) {
  // Données personnelles : fichier lisible par le seul propriétaire (0600).
  await writePrivateJson(messagesPath, messagesSchema.parse(messages))
}

export function updateCompany(input: Company) {
  const company = companySchema.parse(input)
  return withLock(async () => {
    const content = await readContent()
    content.company = company
    await writeContent(content)
  })
}

export function addExpertise(input: Omit<Expertise, "id">) {
  return withLock(async () => {
    const content = await readContent()
    if (content.expertises.length >= LIMITS.expertises) {
      throw new ContentError(`Vous pouvez publier au plus ${LIMITS.expertises} domaines.`)
    }
    const entry = expertiseSchema.parse({
      ...input,
      id: uniqueId(input.title, content.expertises.map((item) => item.id)),
    })
    content.expertises.push(entry)
    await writeContent(content)
  })
}

export function updateExpertise(id: string, input: Omit<Expertise, "id">) {
  const entry = expertiseSchema.parse({ ...input, id })
  return withLock(async () => {
    const content = await readContent()
    const index = content.expertises.findIndex((item) => item.id === id)
    if (index === -1) throw new ContentError("Ce domaine n'existe plus.")
    content.expertises[index] = entry
    await writeContent(content)
  })
}

export function deleteExpertise(id: string) {
  return withLock(async () => {
    const content = await readContent()
    const next = content.expertises.filter((item) => item.id !== id)
    if (next.length === content.expertises.length) {
      throw new ContentError("Ce domaine n'existe plus.")
    }
    content.expertises = next
    await writeContent(content)
  })
}

export function moveExpertise(id: string, direction: -1 | 1) {
  return withLock(async () => {
    const content = await readContent()
    const index = content.expertises.findIndex((item) => item.id === id)
    if (index === -1) throw new ContentError("Ce domaine n'existe plus.")
    content.expertises = moveItem(content.expertises, index, direction)
    await writeContent(content)
  })
}

export function addValue(input: Omit<CompanyValue, "id">) {
  return withLock(async () => {
    const content = await readContent()
    if (content.values.length >= LIMITS.values) {
      throw new ContentError(`Vous pouvez publier au plus ${LIMITS.values} valeurs.`)
    }
    const entry = valueSchema.parse({
      ...input,
      id: uniqueId(input.title, content.values.map((item) => item.id)),
    })
    content.values.push(entry)
    await writeContent(content)
  })
}

export function updateValue(id: string, input: Omit<CompanyValue, "id">) {
  const entry = valueSchema.parse({ ...input, id })
  return withLock(async () => {
    const content = await readContent()
    const index = content.values.findIndex((item) => item.id === id)
    if (index === -1) throw new ContentError("Cette valeur n'existe plus.")
    content.values[index] = entry
    await writeContent(content)
  })
}

export function deleteValue(id: string) {
  return withLock(async () => {
    const content = await readContent()
    const next = content.values.filter((item) => item.id !== id)
    if (next.length === content.values.length) {
      throw new ContentError("Cette valeur n'existe plus.")
    }
    content.values = next
    await writeContent(content)
  })
}

export function moveValue(id: string, direction: -1 | 1) {
  return withLock(async () => {
    const content = await readContent()
    const index = content.values.findIndex((item) => item.id === id)
    if (index === -1) throw new ContentError("Cette valeur n'existe plus.")
    content.values = moveItem(content.values, index, direction)
    await writeContent(content)
  })
}

function photoFilePath(file: string) {
  if (!isSafePhotoFilename(file)) {
    throw new ContentError("Nom de fichier invalide.")
  }
  const full = path.resolve(uploadsDir, file)
  if (!full.startsWith(`${path.resolve(uploadsDir)}${path.sep}`)) {
    throw new ContentError("Nom de fichier invalide.")
  }
  return full
}

export function addPhoto(bytes: Uint8Array, alt: string, caption: string) {
  if (bytes.byteLength === 0) throw new ContentError("Choisissez une image.")
  if (bytes.byteLength > MAX_PHOTO_BYTES) throw new ContentError("L'image dépasse 5 Mo.")
  const extension = imageExtension(bytes)
  if (!extension) {
    throw new ContentError("Format accepté : JPEG, PNG, WebP ou GIF.")
  }

  return withLock(async () => {
    const content = await readContent()
    if (content.photos.length >= LIMITS.photos) {
      throw new ContentError(`Vous pouvez publier au plus ${LIMITS.photos} photos.`)
    }
    const id = uniqueId(alt, content.photos.map((item) => item.id))
    const file = `${id}.${extension}`
    const photo = photoSchema.parse({ id, file, alt, caption })
    await mkdir(uploadsDir, { recursive: true })
    const destination = photoFilePath(file)
    await writeFile(destination, bytes)
    try {
      content.photos.push(photo)
      await writeContent(content)
    } catch (error) {
      await rm(destination, { force: true })
      throw error
    }
  })
}

export function updatePhoto(id: string, alt: string, caption: string) {
  return withLock(async () => {
    const content = await readContent()
    const index = content.photos.findIndex((item) => item.id === id)
    const current = content.photos[index]
    if (!current) throw new ContentError("Cette photo n'existe plus.")
    content.photos[index] = photoSchema.parse({ ...current, alt, caption })
    await writeContent(content)
  })
}

export function deletePhoto(id: string) {
  return withLock(async () => {
    const content = await readContent()
    const current = content.photos.find((item) => item.id === id)
    if (!current) throw new ContentError("Cette photo n'existe plus.")
    content.photos = content.photos.filter((item) => item.id !== id)
    await writeContent(content)
    await rm(photoFilePath(current.file), { force: true })
  })
}

export function movePhoto(id: string, direction: -1 | 1) {
  return withLock(async () => {
    const content = await readContent()
    const index = content.photos.findIndex((item) => item.id === id)
    if (index === -1) throw new ContentError("Cette photo n'existe plus.")
    content.photos = moveItem(content.photos, index, direction)
    await writeContent(content)
  })
}

type NewMessage = Omit<ContactMessage, "id" | "createdAt" | "attachment">

/** Écrit les pièces jointes d'une fiche ; supprime celles déjà écrites en cas d'échec. */
/** Espace occupé par les pièces jointes enregistrées (messages et candidatures). */
export async function storageUsedBytes() {
  const [messages, applications] = await Promise.all([readMessages(), readApplications()])
  return (
    messages.reduce((sum, item) => sum + (item.attachment?.size ?? 0), 0) +
    applications.reduce((sum, item) => sum + item.files.reduce((s, f) => s + f.size, 0), 0)
  )
}

async function storeAttachments(
  space: "messages" | "candidatures",
  recordId: string,
  files: CheckedAttachment[],
): Promise<Attachment[]> {
  const incoming = files.reduce((sum, file) => sum + file.size, 0)
  if (incoming > 0 && (await storageUsedBytes()) + incoming > storageQuotaBytes()) {
    throw new ContentError(
      "Le service ne peut pas recevoir de fichiers pour le moment. Envoyez votre demande sans pièce jointe ou réessayez plus tard.",
    )
  }
  const store = getPrivateFileStore()
  const written: Attachment[] = []
  try {
    for (const file of files) {
      const id = randomBytes(16).toString("hex")
      const key = `${space}/${recordId}/${id}.${file.kind}`
      await store.write(key, file.bytes)
      written.push({
        id,
        kind: file.kind,
        originalName: file.originalName,
        size: file.size,
        key,
        scanned: ANTIVIRUS_ENABLED,
      })
    }
    return written
  } catch (error) {
    await removeAttachments(written)
    throw error
  }
}

async function removeAttachments(attachments: Pick<Attachment, "key">[]) {
  const store = getPrivateFileStore()
  for (const attachment of attachments) {
    await store.remove(attachment.key).catch((error) => {
      console.error("Suppression d'une pièce jointe impossible", attachment.key, error)
    })
  }
}

/**
 * Enregistre un message de contact et, le cas échéant, sa pièce jointe.
 * La promesse ne se résout qu'une fois le fichier ET le message écrits.
 */
export function addMessage(input: NewMessage, attachment?: CheckedAttachment | null) {
  return withLock(async () => {
    const messages = await readMessages()
    const id = uniqueId(
      input.name,
      messages.map((item) => item.id),
    )
    const stored = attachment ? await storeAttachments("messages", id, [attachment]) : []
    try {
      const message = messageSchema.parse({
        ...input,
        id,
        createdAt: new Date().toISOString(),
        attachment: stored[0],
      })
      const all = [message, ...messages]
      const next = all.slice(0, LIMITS.messages)
      await writeMessages(next)
      // Messages les plus anciens retirés par la limite : leurs fichiers aussi.
      await removeAttachments(all.slice(LIMITS.messages).flatMap((item) => item.attachment ?? []))
      return message
    } catch (error) {
      await removeAttachments(stored)
      throw error
    }
  })
}

export function deleteMessage(id: string) {
  return withLock(async () => {
    const messages = await readMessages()
    const removed = messages.find((item) => item.id === id)
    if (!removed) {
      throw new ContentError("Ce message n'existe plus.")
    }
    await writeMessages(messages.filter((item) => item.id !== id))
    await removeAttachments(removed.attachment ? [removed.attachment] : [])
  })
}

export async function readApplications(): Promise<Application[]> {
  try {
    const parsed = await readJson(applicationsPath)
    const result = applicationsSchema.safeParse(parsed)
    if (!result.success) {
      throw new ContentError("Le fichier des candidatures est illisible.")
    }
    return result.data
  } catch (error) {
    if (error instanceof ContentError) throw error
    return []
  }
}

export async function getApplications() {
  await connection()
  return readApplications()
}

async function writeApplications(applications: Application[]) {
  // Données personnelles : fichier lisible par le seul propriétaire (0600).
  await writePrivateJson(applicationsPath, applicationsSchema.parse(applications))
}

type NewApplication = Omit<Application, "id" | "createdAt" | "files">

/**
 * Enregistre une candidature et ses pièces jointes (CV, lettre).
 * La promesse ne se résout qu'une fois les fichiers ET la fiche écrits.
 * Les candidatures ne sont jamais supprimées automatiquement.
 */
export function addApplication(
  input: NewApplication,
  files: { role: "cv" | "lettre"; file: CheckedAttachment }[],
) {
  return withLock(async () => {
    const applications = await readApplications()
    if (applications.length >= LIMITS.applications) {
      throw new ContentError(
        "Le service de candidature ne peut pas enregistrer de nouvelle demande pour le moment. Réessayez plus tard.",
      )
    }
    const id = uniqueId(
      `${input.firstName} ${input.lastName}`,
      applications.map((item) => item.id),
    )
    const stored = await storeAttachments(
      "candidatures",
      id,
      files.map((item) => item.file),
    )
    try {
      const application = applicationSchema.parse({
        ...input,
        id,
        createdAt: new Date().toISOString(),
        files: stored.map((attachment, index) => ({ ...attachment, role: files[index].role })),
      })
      await writeApplications([application, ...applications])
      return application
    } catch (error) {
      await removeAttachments(stored)
      throw error
    }
  })
}

export function deleteApplication(id: string) {
  return withLock(async () => {
    const applications = await readApplications()
    const removed = applications.find((item) => item.id === id)
    if (!removed) throw new ContentError("Cette candidature n'existe plus.")
    await writeApplications(applications.filter((item) => item.id !== id))
    await removeAttachments(removed.files)
  })
}

/** Retrouve une pièce jointe enregistrée (téléchargement administrateur). */
export async function findAttachment(
  space: "messages" | "candidatures",
  recordId: string,
  fileId: string,
): Promise<Attachment | null> {
  if (space === "messages") {
    const message = (await readMessages()).find((item) => item.id === recordId)
    return message?.attachment?.id === fileId ? message.attachment : null
  }
  const application = (await readApplications()).find((item) => item.id === recordId)
  return application?.files.find((file) => file.id === fileId) ?? null
}

export type { Application, Company, ContactMessage, Expertise, Photo, SiteContent, CompanyValue }

/**
 * Suppression automatique selon les durées de conservation fixées par AGS
 * (lib/privacy-config.ts). Sans durée renseignée, rien n'est supprimé.
 */
export function purgeExpiredRecords(now = Date.now()) {
  const days = (value: number | null) => (value && value > 0 ? value * 24 * 60 * 60 * 1000 : null)
  const messageMax = days(privacyConfig.messageRetentionDays)
  const applicationMax = days(privacyConfig.applicationRetentionDays)
  if (!messageMax && !applicationMax) return Promise.resolve({ messages: 0, applications: 0 })
  return withLock(async () => {
    let removedMessages = 0
    let removedApplications = 0
    if (messageMax) {
      const messages = await readMessages()
      const expired = messages.filter((item) => now - Date.parse(item.createdAt) > messageMax)
      if (expired.length) {
        await writeMessages(messages.filter((item) => !expired.includes(item)))
        await removeAttachments(expired.flatMap((item) => item.attachment ?? []))
        removedMessages = expired.length
      }
    }
    if (applicationMax) {
      const applications = await readApplications()
      const expired = applications.filter((item) => now - Date.parse(item.createdAt) > applicationMax)
      if (expired.length) {
        await writeApplications(applications.filter((item) => !expired.includes(item)))
        await removeAttachments(expired.flatMap((item) => item.files))
        removedApplications = expired.length
      }
    }
    return { messages: removedMessages, applications: removedApplications }
  })
}
