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
import {
  companySchema,
  expertiseSchema,
  LIMITS,
  messageSchema,
  messagesSchema,
  photoSchema,
  siteContentSchema,
  valueSchema,
  type Company,
  type ContactInput,
  type ContactMessage,
  type Expertise,
  type Photo,
  type SiteContent,
  type CompanyValue,
} from "@/lib/schema"

const dataDir = path.join(process.cwd(), "data")
const contentPath = path.join(dataDir, "content.json")
const messagesPath = path.join(dataDir, "messages.json")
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
  const parsed = messagesSchema.parse(messages)
  await mkdir(dataDir, { recursive: true })
  const temporary = `${messagesPath}.tmp`
  await writeFile(temporary, `${JSON.stringify(parsed, null, 2)}\n`, "utf8")
  await rename(temporary, messagesPath)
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

export function addMessage(input: ContactInput) {
  return withLock(async () => {
    const messages = await readMessages()
    const message = messageSchema.parse({
      ...input,
      id: uniqueId(
        input.name,
        messages.map((item) => item.id),
      ),
      createdAt: new Date().toISOString(),
    })
    const next = [message, ...messages].slice(0, LIMITS.messages)
    await writeMessages(next)
  })
}

export function deleteMessage(id: string) {
  return withLock(async () => {
    const messages = await readMessages()
    const next = messages.filter((item) => item.id !== id)
    if (next.length === messages.length) {
      throw new ContentError("Ce message n'existe plus.")
    }
    await writeMessages(next)
  })
}

export type { Company, ContactMessage, Expertise, Photo, SiteContent, CompanyValue }
