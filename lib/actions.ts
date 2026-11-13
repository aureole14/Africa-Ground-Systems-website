"use server"

import { headers } from "next/headers"
import { refresh, revalidatePath } from "next/cache"
import { redirect } from "next/navigation"
import type { ActionState } from "@/lib/action-state"
import { clearSessionCookie, isAdmin, setSessionCookie } from "@/lib/auth"
import { ContentError } from "@/lib/errors"
import { formatIssue } from "@/lib/format"
import { MAX_PHOTO_BYTES } from "@/lib/images"
import { createLimiter } from "@/lib/rate-limit"
import {
  applicationInputSchema,
  companySchema,
  contactRequestSchema,
  expertiseSchema,
  valueSchema,
} from "@/lib/schema"
import { CONSENT_VERSION } from "@/lib/privacy-config"
import {
  APPLICATION_ATTACHMENT_KINDS,
  CONTACT_ATTACHMENT_KINDS,
  checkAttachment,
  MAX_APPLICATION_FILE_BYTES,
  MAX_CONTACT_ATTACHMENT_BYTES,
} from "@/lib/uploads"
import { jobOffersData } from "@/data/site/careers"
import {
  getAdminPassword,
  getSessionSecret,
  passwordsMatch,
} from "@/lib/session"
import {
  addApplication,
  addExpertise,
  addMessage,
  deleteApplication,
  addPhoto,
  addValue,
  deleteExpertise,
  deleteMessage,
  deletePhoto,
  deleteValue,
  moveExpertise,
  movePhoto,
  moveValue,
  updateCompany,
  updateExpertise,
  updatePhoto,
  updateValue,
} from "@/lib/store"
import * as z from "zod"

const loginLimiter = createLimiter(8, 15 * 60 * 1000)
const contactLimiter = createLimiter(5, 60 * 60 * 1000)
const applicationLimiter = createLimiter(5, 60 * 60 * 1000)

function field(formData: FormData, name: string) {
  const value = formData.get(name)
  return typeof value === "string" ? value.replaceAll("\r\n", "\n").trim() : ""
}

function directionFrom(formData: FormData) {
  return formData.get("direction") === "up" ? -1 : 1
}

async function clientKey() {
  const headerList = await headers()
  return headerList.get("x-forwarded-for")?.split(",")[0]?.trim() || "local"
}

async function denied(): Promise<ActionState | null> {
  if (await isAdmin()) return null
  return {
    status: "error",
    message: "Session expirée. Reconnectez-vous.",
  }
}

function failure(error: unknown): ActionState {
  if (error instanceof z.ZodError) {
    return { status: "error", message: formatIssue(error) }
  }
  if (error instanceof ContentError) {
    return { status: "error", message: error.message }
  }
  console.error(error)
  return { status: "error", message: "L'enregistrement a échoué." }
}

function published(message: string): ActionState {
  revalidatePath("/", "layout")
  refresh()
  return { status: "success", message }
}

export async function login(
  _previous: ActionState,
  formData: FormData,
): Promise<ActionState> {
  const key = await clientKey()
  if (loginLimiter.blocked(key)) {
    return {
      status: "error",
      message: "Trop de tentatives. Réessayez dans quelques minutes.",
    }
  }

  const expected = getAdminPassword()
  const secret = getSessionSecret()
  if (!expected || !secret) {
    return {
      status: "error",
      message: "L'administration n'est pas configurée sur ce serveur.",
    }
  }

  if (!passwordsMatch(field(formData, "password"), expected, secret)) {
    loginLimiter.hit(key)
    return { status: "error", message: "Mot de passe incorrect." }
  }

  const stored = await setSessionCookie()
  if (!stored) {
    return {
      status: "error",
      message: "L'administration n'est pas configurée sur ce serveur.",
    }
  }

  redirect("/admin")
}

export async function logout() {
  await clearSessionCookie()
  redirect("/admin/connexion")
}

export async function saveCompany(
  _previous: ActionState,
  formData: FormData,
): Promise<ActionState> {
  const blocked = await denied()
  if (blocked) return blocked

  try {
    await updateCompany(
      companySchema.parse({
        name: field(formData, "name"),
        tagline: field(formData, "tagline"),
        summary: field(formData, "summary"),
        about: field(formData, "about"),
        mission: field(formData, "mission"),
        vision: field(formData, "vision"),
        email: field(formData, "email"),
        phone: field(formData, "phone"),
        address: field(formData, "address"),
      }),
    )
    return published("Présentation publiée.")
  } catch (error) {
    return failure(error)
  }
}

export async function saveEntry(
  _previous: ActionState,
  formData: FormData,
): Promise<ActionState> {
  const blocked = await denied()
  if (blocked) return blocked

  const kind = formData.get("kind")
  const intent = formData.get("intent")
  const id = field(formData, "id")

  try {
    if (kind === "expertise") {
      if (intent === "add") {
        const input = expertiseSchema.omit({ id: true }).parse({
          title: field(formData, "title"),
          summary: field(formData, "summary"),
          details: field(formData, "details"),
        })
        await addExpertise(input)
        return published("Domaine ajouté.")
      }
      if (intent === "delete") {
        await deleteExpertise(id)
        return published("Domaine retiré.")
      }
      if (intent === "move") {
        await moveExpertise(id, directionFrom(formData))
        return published("Ordre mis à jour.")
      }
      const input = expertiseSchema.omit({ id: true }).parse({
        title: field(formData, "title"),
        summary: field(formData, "summary"),
        details: field(formData, "details"),
      })
      await updateExpertise(id, input)
      return published("Domaine publié.")
    }

    if (kind === "value") {
      if (intent === "add") {
        const input = valueSchema.omit({ id: true }).parse({
          title: field(formData, "title"),
          description: field(formData, "description"),
        })
        await addValue(input)
        return published("Valeur ajoutée.")
      }
      if (intent === "delete") {
        await deleteValue(id)
        return published("Valeur retirée.")
      }
      if (intent === "move") {
        await moveValue(id, directionFrom(formData))
        return published("Ordre mis à jour.")
      }
      const input = valueSchema.omit({ id: true }).parse({
        title: field(formData, "title"),
        description: field(formData, "description"),
      })
      await updateValue(id, input)
      return published("Valeur publiée.")
    }

    return { status: "error", message: "Type de contenu inconnu." }
  } catch (error) {
    return failure(error)
  }
}

export async function savePhoto(
  _previous: ActionState,
  formData: FormData,
): Promise<ActionState> {
  const blocked = await denied()
  if (blocked) return blocked

  const intent = formData.get("intent")
  const id = field(formData, "id")

  try {
    if (intent === "upload") {
      const file = formData.get("file")
      if (!(file instanceof File) || file.size === 0) {
        throw new ContentError("Choisissez une image.")
      }
      if (file.size > MAX_PHOTO_BYTES) {
        throw new ContentError("L'image dépasse 5 Mo.")
      }
      const bytes = new Uint8Array(await file.arrayBuffer())
      await addPhoto(bytes, field(formData, "alt"), field(formData, "caption"))
      return published("Photo publiée.")
    }
    if (intent === "delete") {
      await deletePhoto(id)
      return published("Photo retirée.")
    }
    if (intent === "move") {
      await movePhoto(id, directionFrom(formData))
      return published("Ordre mis à jour.")
    }
    await updatePhoto(id, field(formData, "alt"), field(formData, "caption"))
    return published("Légende publiée.")
  } catch (error) {
    return failure(error)
  }
}

export async function removeMessage(
  _previous: ActionState,
  formData: FormData,
): Promise<ActionState> {
  const blocked = await denied()
  if (blocked) return blocked

  try {
    await deleteMessage(field(formData, "id"))
    return published("Message retiré.")
  } catch (error) {
    return failure(error)
  }
}

/**
 * Formulaire Contact (page /contact, issue d'ags_website).
 * Le succès n'est renvoyé qu'après l'écriture effective du message et de
 * son éventuelle pièce jointe.
 */
export async function submitContact(
  _previous: ActionState,
  formData: FormData,
): Promise<ActionState> {
  if (field(formData, "website")) {
    return {
      status: "success",
      message: "Message reçu. Nous vous répondrons si une suite est nécessaire.",
    }
  }

  const parsed = contactRequestSchema.safeParse({
    firstName: field(formData, "firstName"),
    lastName: field(formData, "lastName"),
    organization: field(formData, "organization"),
    email: field(formData, "email"),
    phone: field(formData, "phone"),
    country: field(formData, "country"),
    projectLocation: field(formData, "projectLocation"),
    projectType: field(formData, "projectType"),
    surfaceEstimate: field(formData, "surfaceEstimate"),
    message: field(formData, "message"),
  })
  if (!parsed.success) {
    return { status: "error", message: formatIssue(parsed.error) }
  }

  const key = parsed.data.email.toLowerCase()
  if (contactLimiter.blocked(key)) {
    return {
      status: "error",
      message: "Plusieurs messages ont déjà été envoyés. Réessayez plus tard.",
    }
  }

  try {
    const attachment = await checkAttachment(formData.get("attachment"), {
      label: "La pièce jointe",
      accepted: CONTACT_ATTACHMENT_KINDS,
      maxBytes: MAX_CONTACT_ATTACHMENT_BYTES,
    })
    const data = parsed.data
    await addMessage(
      {
        name: `${data.firstName} ${data.lastName}`.slice(0, 80),
        email: data.email,
        subject: (data.projectType || "Demande de contact").slice(0, 140),
        body: data.message,
        firstName: data.firstName,
        lastName: data.lastName,
        organization: data.organization || undefined,
        phone: data.phone || undefined,
        country: data.country || undefined,
        projectLocation: data.projectLocation || undefined,
        projectType: data.projectType || undefined,
        surfaceEstimate: data.surfaceEstimate || undefined,
      },
      attachment,
    )
    contactLimiter.hit(key)
    revalidatePath("/admin")
    return {
      status: "success",
      message: attachment
        ? "Demande et pièce jointe enregistrées."
        : "Demande enregistrée.",
    }
  } catch (error) {
    return failure(error)
  }
}

/**
 * Formulaire de candidature (page /carrieres).
 * Le succès n'est renvoyé qu'après l'écriture effective des fichiers et de la fiche.
 */
export async function submitApplication(
  _previous: ActionState,
  formData: FormData,
): Promise<ActionState> {
  if (field(formData, "website")) {
    return { status: "success", message: "Candidature reçue." }
  }

  if (formData.get("consent") !== "on") {
    return {
      status: "error",
      message: "Merci d’accepter le traitement de vos données pour transmettre votre candidature.",
    }
  }

  const parsed = applicationInputSchema.safeParse({
    firstName: field(formData, "firstName"),
    lastName: field(formData, "lastName"),
    email: field(formData, "email"),
    phone: field(formData, "phone"),
    country: field(formData, "country"),
    trade: field(formData, "trade"),
    availability: field(formData, "availability"),
    experienceYears: field(formData, "experienceYears"),
    message: field(formData, "message"),
  })
  if (!parsed.success) {
    return { status: "error", message: formatIssue(parsed.error) }
  }

  const key = parsed.data.email.toLowerCase()
  if (applicationLimiter.blocked(key)) {
    return {
      status: "error",
      message: "Plusieurs candidatures ont déjà été envoyées. Réessayez plus tard.",
    }
  }

  // Offre visée : retrouvée côté serveur, le titre envoyé par le navigateur n'est pas utilisé.
  const offer = jobOffersData.find((item) => item.id === field(formData, "offerId"))

  try {
    const cv = await checkAttachment(formData.get("cv"), {
      label: "Le CV",
      accepted: APPLICATION_ATTACHMENT_KINDS,
      maxBytes: MAX_APPLICATION_FILE_BYTES,
    })
    const letter = await checkAttachment(formData.get("lettre"), {
      label: "La lettre de motivation",
      accepted: APPLICATION_ATTACHMENT_KINDS,
      maxBytes: MAX_APPLICATION_FILE_BYTES,
    })
    const files = [
      ...(cv ? [{ role: "cv" as const, file: cv }] : []),
      ...(letter ? [{ role: "lettre" as const, file: letter }] : []),
    ]
    await addApplication(
      {
        ...parsed.data,
        kind: offer ? "offre" : "spontanee",
        offerId: offer?.id,
        offerTitle: offer?.title,
        consent: { accepted: true, at: new Date().toISOString(), version: CONSENT_VERSION },
      },
      files,
    )
    applicationLimiter.hit(key)
    revalidatePath("/admin")
    return {
      status: "success",
      message:
        files.length > 0
          ? `Candidature et ${files.length > 1 ? "pièces jointes enregistrées" : "pièce jointe enregistrée"}.`
          : "Candidature enregistrée.",
    }
  } catch (error) {
    return failure(error)
  }
}

export async function removeApplication(
  _previous: ActionState,
  formData: FormData,
): Promise<ActionState> {
  const blocked = await denied()
  if (blocked) return blocked

  try {
    await deleteApplication(field(formData, "id"))
    return published("Candidature supprimée.")
  } catch (error) {
    return failure(error)
  }
}
