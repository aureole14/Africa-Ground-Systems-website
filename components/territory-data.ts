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
      city("Abidjan", 73.8, 80, [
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
      city("Yamoussoukro", 54.2, 60.6, [
        "Parc du lac",
        "Stade de la paix",
        "Allées arborées",
        "Golf de la capitale",
      ], 4),
      city("Bouaké", 58.1, 47.8, ["Stade de Bouaké", "Parc urbain", "Drainage central"], 2),
      city("San Pedro", 33.3, 87.5, ["Port végétal", "Terrain de sport"], 6),
      city("Korhogo", 48.8, 21.6, [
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

/**
 * Cartes géographiques réelles, par pays. Les villes de ces pays sont placées
 * en pourcentage de cette carte (x, y), calculé depuis leurs coordonnées GPS.
 * Contour : Natural Earth 1:50m (domaine public), projection équirectangulaire.
 */
export type CountryMap = { width: number; height: number; path: string }

export const countryMaps: Partial<Record<string, CountryMap>> = {
  "cote-divoire": {
    width: 193.4,
    height: 203.2,
    path: "M170.1 173.9L169.3 175.1L165.3 174.3L166.3 173.3L170.1 173.9ZM24.2 22.8L25.1 22.8L27.4 22.1L29.5 20.6L31.4 17.5L34.0 14.9L37.0 15.1L37.8 14.6L38.9 14.5L40.1 16.2L41.4 17.5L42.2 17.5L42.9 19.9L48.3 21.0L50.6 21.6L52.5 23.4L53.2 23.4L54.0 23.1L54.6 22.4L54.8 21.8L53.9 20.2L54.3 18.7L55.2 17.5L56.6 17.4L58.6 17.0L61.0 17.0L62.8 17.2L63.5 16.0L62.9 12.4L63.0 10.4L63.3 8.7L64.0 8.0L66.6 10.1L69.1 10.9L70.8 10.9L71.3 10.6L70.6 8.3L70.8 7.6L71.4 7.2L72.6 6.9L75.7 6.0L76.0 6.2L76.6 9.8L76.3 11.0L77.0 13.4L77.8 15.7L77.7 16.6L77.0 18.1L76.3 19.3L76.3 19.9L77.6 20.8L80.0 21.7L82.4 21.9L83.8 20.5L85.2 19.5L86.2 18.5L86.5 17.1L88.1 16.0L92.5 14.7L96.6 14.5L97.6 14.9L99.5 16.9L101.8 18.3L105.4 18.1L108.0 18.9L110.2 20.5L111.7 23.9L113.4 26.3L114.1 29.8L116.7 31.7L118.7 32.5L121.5 35.0L124.3 36.3L127.3 36.0L128.6 37.3L130.8 38.3L133.0 38.4L135.0 35.4L137.5 34.3L144.0 31.9L146.6 30.9L149.2 30.2L155.4 30.0L161.2 30.7L164.1 31.3L166.0 30.9L167.9 32.2L169.8 35.2L171.4 36.1L173.0 37.1L174.2 39.4L175.6 41.7L176.4 42.7L178.1 44.9L179.6 45.0L181.1 44.0L181.7 43.3L182.0 44.8L181.4 47.2L181.5 48.7L182.4 49.2L181.9 51.2L180.2 54.4L180.2 56.4L181.9 57.0L183.1 59.0L183.8 62.5L184.6 63.7L184.6 64.4L185.8 72.9L187.4 81.5L186.4 82.6L185.1 82.9L184.2 83.3L184.0 84.1L184.5 85.3L184.2 86.3L182.5 87.1L178.9 89.8L178.7 90.8L177.7 93.2L176.9 94.6L175.8 97.2L173.9 104.1L173.2 109.8L173.1 111.6L172.4 112.8L171.5 114.6L167.6 119.5L165.7 123.5L165.9 125.2L166.0 127.0L165.4 128.3L165.5 131.7L166.0 134.5L166.7 137.3L169.5 145.2L171.0 149.9L171.9 153.8L172.7 156.4L173.5 157.4L173.8 158.4L178.0 159.1L178.8 159.7L180.0 164.7L179.8 167.0L178.9 167.9L179.0 169.8L178.8 172.2L178.2 173.1L175.8 173.3L174.2 174.2L172.1 173.8L171.9 173.2L170.8 173.0L167.7 171.6L168.2 167.3L166.7 167.1L165.6 167.7L163.4 172.9L162.3 173.8L146.8 171.1L143.4 168.9L139.4 168.4L132.3 168.7L126.5 169.3L124.8 170.6L139.5 169.9L141.1 170.0L141.8 170.8L123.2 172.5L116.2 173.6L114.1 173.3L112.5 171.6L104.8 171.4L103.2 172.0L102.3 173.2L105.3 172.9L110.1 172.9L111.3 173.8L96.4 175.0L86.0 177.4L81.6 179.1L67.1 184.9L58.3 187.6L56.0 188.6L52.0 191.4L46.8 193.1L41.0 196.4L37.5 197.2L36.7 196.1L36.6 190.6L36.1 183.1L36.3 180.2L36.8 177.5L36.8 175.3L38.5 174.5L39.0 173.5L39.3 170.6L40.9 168.0L40.9 163.4L41.4 162.4L41.8 161.2L41.1 158.2L40.2 152.5L39.7 152.1L39.3 152.4L38.4 152.5L34.8 150.5L32.0 150.2L30.0 148.5L29.9 146.6L28.9 145.4L28.2 143.2L27.3 140.7L24.5 139.1L21.9 138.8L20.1 139.1L17.9 139.0L15.4 138.2L13.7 137.2L12.1 135.3L10.6 133.8L9.4 134.0L7.9 133.7L6.5 133.0L6.0 132.5L12.0 126.6L14.1 123.7L14.3 121.9L14.3 120.1L15.0 118.3L15.1 115.5L11.8 105.4L10.9 102.2L10.1 101.3L9.5 101.0L11.2 99.7L13.5 100.0L17.1 101.0L17.8 100.0L20.5 94.9L20.4 93.0L20.2 91.7L21.8 88.2L23.0 86.8L23.7 85.4L23.5 83.4L22.5 82.6L21.3 82.8L19.8 82.3L17.5 81.1L16.3 80.1L16.7 75.5L16.9 74.1L17.7 73.2L19.0 73.0L22.5 72.9L25.3 73.4L27.9 73.7L29.2 73.7L30.3 75.1L31.7 76.5L33.0 76.5L33.4 75.4L33.1 70.8L32.3 68.4L30.4 66.1L25.4 64.1L25.3 61.3L25.8 58.3L26.9 57.2L30.6 55.3L29.9 54.3L28.7 53.2L26.4 52.1L26.9 48.5L27.0 45.2L25.1 45.6L23.0 45.8L21.3 44.8L19.9 42.9L19.6 37.5L19.6 31.3L19.3 28.5L19.9 27.1L21.6 25.7L23.5 24.0L24.2 22.8Z",
  },
}

// Silhouettes stylisées des pays sans carte réelle (villes placées sur le plateau).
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
