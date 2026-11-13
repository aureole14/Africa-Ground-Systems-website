import * as z from "zod"

export const LIMITS = {
  expertises: 12,
  values: 8,
  photos: 40,
  messages: 200,
  applications: 1000,
} as const

const idSchema = z.string().regex(/^[a-z0-9-]{1,48}$/)

export const companySchema = z.object({
  name: z.string().min(1).max(80),
  tagline: z.string().min(1).max(160),
  summary: z.string().min(1).max(600),
  about: z.string().min(1).max(4000),
  mission: z.string().min(1).max(800),
  vision: z.string().min(1).max(800),
  email: z.union([z.literal(""), z.email().max(120)]),
  phone: z
    .string()
    .max(40)
    .refine((value) => value === "" || (value.length >= 6 && /\d/.test(value))),
  address: z.string().max(200),
})

export const expertiseSchema = z.object({
  id: idSchema,
  title: z.string().min(1).max(80),
  summary: z.string().min(1).max(280),
  details: z.string().max(2000),
})

export const valueSchema = z.object({
  id: idSchema,
  title: z.string().min(1).max(80),
  description: z.string().min(1).max(400),
})

export const photoSchema = z.object({
  id: idSchema,
  file: z.string().regex(/^[a-z0-9-]+\.(jpg|png|webp|gif)$/),
  alt: z.string().min(1).max(180),
  caption: z.string().max(240),
})

export const siteContentSchema = z.object({
  company: companySchema,
  expertises: z.array(expertiseSchema).max(LIMITS.expertises),
  values: z.array(valueSchema).max(LIMITS.values),
  photos: z.array(photoSchema).max(LIMITS.photos),
})

/** Pièce jointe stockée en privé (voir lib/private-files.ts). */
export const attachmentSchema = z.object({
  id: z.string().regex(/^[a-f0-9]{32}$/),
  kind: z.enum(["pdf", "doc", "docx", "dwg", "jpg", "png"]),
  originalName: z.string().min(1).max(140),
  size: z.number().int().positive(),
  key: z.string().max(200),
  /** false tant qu'aucun antivirus n'est branché (lib/uploads.ts). */
  scanned: z.boolean(),
})

const optionalText = (max: number) => z.string().max(max).optional()

export const messageSchema = z.object({
  id: idSchema,
  name: z.string().min(1).max(80),
  email: z.email().max(120),
  subject: z.string().min(1).max(140),
  body: z.string().min(1).max(4000),
  createdAt: z.string().min(10).max(40),
  // Champs du formulaire Contact issu d'ags_website (facultatifs : les
  // messages enregistrés avant la fusion restent valides).
  firstName: optionalText(80),
  lastName: optionalText(80),
  organization: optionalText(140),
  phone: optionalText(40),
  country: optionalText(80),
  projectLocation: optionalText(140),
  projectType: optionalText(160),
  surfaceEstimate: optionalText(80),
  attachment: attachmentSchema.optional(),
})

export const messagesSchema = z.array(messageSchema).max(LIMITS.messages)

/** Demande envoyée par le formulaire Contact. */
export const contactRequestSchema = z.object({
  firstName: z.string().min(1).max(80),
  lastName: z.string().min(1).max(80),
  organization: z.string().max(140),
  email: z.email().max(120),
  phone: z.string().max(40),
  country: z.string().max(80),
  projectLocation: z.string().max(140),
  projectType: z.string().max(160),
  surfaceEstimate: z.string().max(80),
  message: z.string().min(1).max(4000),
})

export const applicationFileSchema = attachmentSchema.extend({
  role: z.enum(["cv", "lettre"]),
})

export const applicationSchema = z.object({
  id: idSchema,
  createdAt: z.string().min(10).max(40),
  kind: z.enum(["spontanee", "offre"]),
  offerId: z.string().max(80).optional(),
  offerTitle: z.string().max(160).optional(),
  firstName: z.string().min(1).max(80),
  lastName: z.string().min(1).max(80),
  email: z.email().max(120),
  phone: z.string().min(1).max(40),
  country: z.string().max(80),
  trade: z.string().max(160),
  availability: z.string().max(80),
  experienceYears: z.string().max(80),
  message: z.string().max(4000),
  consent: z.object({
    accepted: z.literal(true),
    at: z.string().min(10).max(40),
    version: z.string().max(40),
  }),
  files: z.array(applicationFileSchema).max(2),
})

export const applicationsSchema = z.array(applicationSchema).max(LIMITS.applications)

/** Candidature envoyée par le formulaire Carrières. */
export const applicationInputSchema = applicationSchema.pick({
  firstName: true,
  lastName: true,
  email: true,
  phone: true,
  country: true,
  trade: true,
  availability: true,
  experienceYears: true,
  message: true,
})

export const contactSchema = z.object({
  name: z.string().min(1).max(80),
  email: z.email().max(120),
  subject: z.string().min(1).max(140),
  body: z.string().min(1).max(4000),
})

export type Company = z.infer<typeof companySchema>
export type Expertise = z.infer<typeof expertiseSchema>
export type CompanyValue = z.infer<typeof valueSchema>
export type Photo = z.infer<typeof photoSchema>
export type SiteContent = z.infer<typeof siteContentSchema>
export type ContactMessage = z.infer<typeof messageSchema>
export type ContactInput = z.infer<typeof contactSchema>
export type Attachment = z.infer<typeof attachmentSchema>
export type ContactRequest = z.infer<typeof contactRequestSchema>
export type Application = z.infer<typeof applicationSchema>
export type ApplicationFile = z.infer<typeof applicationFileSchema>
export type ApplicationInput = z.infer<typeof applicationInputSchema>
