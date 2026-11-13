import * as z from "zod"

const FIELD_LABELS: Record<string, string> = {
  name: "Le nom",
  tagline: "La signature",
  summary: "Le résumé",
  about: "La présentation",
  mission: "La mission",
  vision: "La vision",
  email: "L'adresse e-mail",
  phone: "Le téléphone",
  address: "L'adresse",
  title: "Le titre",
  details: "Le détail",
  description: "La description",
  alt: "Le texte alternatif",
  caption: "La légende",
  subject: "Le sujet",
  body: "Le message",
  firstName: "Le prénom",
  lastName: "Le nom",
  organization: "L'entreprise",
  country: "Le pays",
  projectLocation: "La localisation du projet",
  projectType: "Le type de projet",
  surfaceEstimate: "La surface estimée",
  message: "Le message",
  trade: "La spécialité",
  availability: "La disponibilité",
  experienceYears: "L'expérience",
}

export function formatIssue(error: z.ZodError) {
  const issue = error.issues[0]
  if (!issue) return "Les informations envoyées sont incomplètes."

  const field = String(issue.path.at(-1) ?? "")
  const label = FIELD_LABELS[field] ?? "Un champ"

  if (issue.code === "too_big") return `${label} est trop long.`
  if (issue.code === "too_small") return `${label} est obligatoire.`
  if (field === "email") return "L'adresse e-mail n'est pas valide."
  if (field === "phone") return "Le téléphone n'est pas valide."
  return `${label} n'est pas valide.`
}

export function formatDate(iso: string) {
  const date = new Date(iso)
  if (Number.isNaN(date.getTime())) return iso
  return new Intl.DateTimeFormat("fr-FR", {
    dateStyle: "medium",
    timeStyle: "short",
    timeZone: "Africa/Abidjan",
  }).format(date)
}
