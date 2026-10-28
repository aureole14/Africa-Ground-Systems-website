import * as z from "zod"

export const LIMITS = {
  expertises: 12,
  values: 8,
  photos: 40,
  messages: 200,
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

export const messageSchema = z.object({
  id: idSchema,
  name: z.string().min(1).max(80),
  email: z.email().max(120),
  subject: z.string().min(1).max(140),
  body: z.string().min(1).max(4000),
  createdAt: z.string().min(10).max(40),
})

export const messagesSchema = z.array(messageSchema).max(LIMITS.messages)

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
