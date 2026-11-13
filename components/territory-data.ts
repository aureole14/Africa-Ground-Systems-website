export type Expertise = {
  label: string
  image: string
  video: string
  href: string
}

export type Project = {
  id: string
  name: string
  year: string
  surface: string
  mission: string
  expertise: Expertise
}

export type City = {
  id: string
  name: string
  x: number
  y: number
  projects: Project[]
}

export type Country = {
  id: string
  name: string
  x: number
  y: number
  cities: City[]
}

const expertises: Expertise[] = [
  {
    label: "Sport",
    image: "/images/preview-infrastructures-sportives.jpg",
    video: "/videos/infrastructures-sportives.mp4",
    href: "/expertises#infrastructures-sportives",
  },
  {
    label: "Paysage",
    image: "/images/preview-paysage-espaces-verts.jpg",
    video: "/videos/paysage-espaces-verts.mp4",
    href: "/expertises#paysage-espaces-verts",
  },
  {
    label: "Végétal",
    image: "/images/preview-pepiniere-genie-vegetal.jpg",
    video: "/videos/pepiniere-genie-vegetal.mp4",
    href: "/expertises#pepiniere-genie-vegetal",
  },
  {
    label: "Environnement",
    image: "/images/preview-environnement-hydraulique.jpg",
    video: "/videos/environnement-hydraulique.mp4",
    href: "/expertises#environnement-hydraulique",
  },
  {
    label: "Équipements",
    image: "/images/preview-materiels-equipements.jpg",
    video: "/videos/materiels-equipements.mp4",
    href: "/expertises#materiels-equipements",
  },
]

const missions: Record<string, string> = {
  Sport: "Sol sportif, drainage et entretien pour une pratique sûre et durable.",
  Paysage: "Composition végétale et modelé de sol pour un espace public identitaire.",
  Végétal: "Production et mise en œuvre végétale pour stabiliser et reverdir.",
  Environnement: "Gestion de l'eau et hydraulique douce intégrées au projet.",
  Équipements: "Conseil et déploiement du matériel d'entretien adapté au site.",
}

const surfaces = ["1,2 ha", "2,4 ha", "4,8 ha", "6 ha", "8 ha", "14 ha"]

function slug(value: string) {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "")
}

function makeProjects(city: string, names: string[], seed: number): Project[] {
  return names.map((name, index) => {
    const expertise = expertises[(seed + index) % expertises.length]
    return {
      id: `${slug(city)}-${slug(name)}`,
      name,
      year: String(2015 + ((seed + index) % 10)),
      surface: surfaces[(seed + index) % surfaces.length],
      mission: missions[expertise.label],
      expertise,
    }
  })
}

function city(name: string, x: number, y: number, names: string[], seed: number): City {
  return { id: slug(name), name, x, y, projects: makeProjects(name, names, seed) }
}

export const countries: Country[] = [
  {
    id: "cote-divoire",
    name: "Côte d'Ivoire",
    x: 22,
    y: 43,
    cities: [
      city("Abidjan", 62, 78, [
        "Golf Riviera",
        "Stade Municipal",
        "Parc Paysager",
        "Revégétalisation Bassam",
        "Centre de loisirs",
        "Plateau de Marcory",
        "Jardin du Banco",
        "Terrain de Yopougon",
        "Drainage de Cocody",
        "Esplanade du Plateau",
        "Pépinière de Bingerville",
        "Golf du Lac",
      ], 1),
      city("Yamoussoukro", 46, 52, [
        "Parc du lac",
        "Stade de la paix",
        "Allées arborées",
        "Golf de la capitale",
      ], 4),
      city("Bouaké", 58, 40, ["Stade de Bouaké", "Parc urbain", "Drainage central"], 2),
      city("San Pedro", 28, 76, ["Port végétal", "Terrain de sport"], 6),
      city("Korhogo", 52, 16, [
        "Stade régional",
        "Pépinière nord",
        "Place du marché",
        "Irrigation maraîchère",
      ], 3),
    ],
  },
  {
    id: "senegal",
    name: "Sénégal",
    x: 12,
    y: 34,
    cities: [
      city("Dakar", 24, 46, [
        "Corniche paysagère",
        "Stade urbain",
        "Parc de la pointe",
        "Golf des Almadies",
        "Drainage côtier",
        "Jardin de Ouakam",
      ], 2),
      city("Saint-Louis", 48, 18, ["Quais végétalisés", "Stade du fleuve", "Langue arborée"], 5),
      city("Thiès", 46, 48, ["Plateau multisport", "Pépinière"], 7),
      city("Ziguinchor", 42, 82, ["Parc du fleuve"], 8),
    ],
  },
  {
    id: "ghana",
    name: "Ghana",
    x: 34,
    y: 39,
    cities: [
      city("Accra", 58, 74, [
        "Parc de Ridge",
        "Sols du stade",
        "Drainage côtier",
        "Plateau communautaire",
      ], 1),
      city("Kumasi", 44, 50, ["Jardin royal", "Terrain central"], 4),
      city("Tamale", 50, 24, ["Stade nord", "Irrigation"], 6),
    ],
  },
  {
    id: "cameroun",
    name: "Cameroun",
    x: 46,
    y: 48,
    cities: [
      city("Douala", 34, 58, ["Berges du Wouri", "Stade"], 2),
      city("Yaoundé", 52, 42, ["Colline arborée", "Plateau sportif"], 5),
    ],
  },
]

export function countryCount(country: Country) {
  return country.cities.reduce((sum, item) => sum + item.projects.length, 0)
}

export const territoryTotal = countries.reduce((sum, country) => sum + countryCount(country), 0)

export function ringSize(count: number) {
  return 40 + count * 1.05
}

export function constellation(count: number) {
  return Array.from({ length: count }, (_, index) => {
    const angle = index * 2.399963
    const radius = 16 + Math.sqrt(index) * 11
    return {
      x: Math.min(86, Math.max(14, 50 + Math.cos(angle) * radius * 0.9)),
      y: Math.min(84, Math.max(16, 50 + Math.sin(angle) * radius * 0.72)),
    }
  })
}

export const africaPath =
  "M56 25L81 22L124 16L162 16L216 46L243 46L281 52L314 117L341 171L385 171L358 224L336 242L319 278L298 325L287 390L260 432L205 444L195 402L173 337L178 283L157 242L151 212L124 200L102 206L75 206L43 194L26 171L15 153L21 117L32 81L53 46Z"

export const madagascarPath = "M352 348L370 362L364 404L346 392Z"

export const countryShapes: Record<string, string> = {
  "cote-divoire":
    "M78 22C108 16 142 24 156 52C168 82 162 118 170 156C178 196 168 226 142 236C112 246 78 232 58 200C40 168 36 124 48 84C58 52 62 30 78 22Z",
  senegal:
    "M96 28C132 22 158 48 150 84C166 96 156 132 148 168C140 206 118 230 86 222C58 214 36 184 28 146C18 112 22 86 48 64C62 48 74 34 96 28Z",
  ghana:
    "M70 24C108 18 146 36 152 74C158 116 150 162 156 204C140 228 96 236 64 214C40 196 28 156 34 112C40 70 48 34 70 24Z",
  cameroun:
    "M108 20C142 28 156 64 148 104C160 140 150 184 124 220C96 236 62 214 52 176C40 136 36 92 58 56C74 32 88 16 108 20Z",
}
