import {
  LeafIcon,
  LightbulbIcon,
  SettingsIcon,
  UsersIcon,
} from "lucide-react"
import { HomeHeroCarousel, type HeroSlide } from "@/components/home-hero-carousel"

const slides: HeroSlide[] = [
  {
    id: "infrastructures-sportives",
    title: "Infrastructures sportives",
    eyebrow: "Terre · Sport · Performance · Afrique",
    subtitle:
      "Conception, réalisation et entretien de terrains et équipements sportifs : football, golf, plateaux multisports — des surfaces durables et sécurisées.",
    video: "/videos/infrastructures-sportives.mp4",
    poster: "/images/preview-infrastructures-sportives.jpg",
    href: "/expertises#infrastructures-sportives",
  },
  {
    id: "paysage-espaces-verts",
    title: "Paysage & espaces verts",
    eyebrow: "Terre · Végétal · Cadre de vie · Afrique",
    subtitle:
      "Création et valorisation d'espaces paysagers adaptés au climat et à l'usage — du projet à la plantation, pour des lieux durables et identitaires.",
    video: "/videos/paysage-espaces-verts.mp4",
    poster: "/images/preview-paysage-espaces-verts.jpg",
    href: "/expertises#paysage-espaces-verts",
  },
  {
    id: "pepiniere-genie-vegetal",
    title: "Pépinière & génie végétal",
    eyebrow: "Terre · Plante · Stabilisation · Afrique",
    subtitle:
      "Production végétale et techniques de génie végétal pour protéger les sols, restaurer les milieux et accompagner vos aménagements.",
    video: "/videos/pepiniere-genie-vegetal.mp4",
    poster: "/images/preview-pepiniere-genie-vegetal.jpg",
    href: "/expertises#pepiniere-genie-vegetal",
  },
  {
    id: "environnement-hydraulique",
    title: "Environnement & hydraulique",
    eyebrow: "Terre · Eau · Résilience · Afrique",
    subtitle:
      "Irrigation, drainage et hydraulique douce : des solutions environnementales intégrées dès la conception pour des ouvrages résilients.",
    video: "/videos/environnement-hydraulique.mp4",
    poster: "/images/preview-environnement-hydraulique.jpg",
    href: "/expertises#environnement-hydraulique",
  },
  {
    id: "materiels-equipements",
    title: "Matériels & équipements",
    eyebrow: "Terre · Technique · Chantier · Afrique",
    subtitle:
      "Conseil et mise à disposition d'équipements adaptés aux chantiers d'aménagement, d'entretien sportif et d'espaces verts.",
    video: "/videos/materiels-equipements.mp4",
    poster: "/images/preview-materiels-equipements.jpg",
    href: "/expertises#materiels-equipements",
  },
]

const pillars = [
  { title: "Des solutions durables", icon: LeafIcon },
  { title: "Une expertise technique", icon: SettingsIcon },
  { title: "Un accompagnement sur mesure", icon: UsersIcon },
  { title: "Une innovation tournée vers l'Afrique", icon: LightbulbIcon },
]

export async function HomePage() {
  return (
    <>
      <HomeHeroCarousel slides={slides} />

      <section
        id="engagements"
        aria-labelledby="engagements-titre"
        className="relative overflow-hidden bg-ags-brown text-ags-cream"
      >
        <div
          aria-hidden
          className="pointer-events-none absolute inset-y-0 right-0 w-[42%] opacity-[0.14]"
          style={{
            backgroundImage:
              "repeating-linear-gradient(-35deg, transparent, transparent 10px, #da8500 10px, #da8500 11px)",
          }}
        />
        <div className="relative mx-auto grid max-w-[92rem] gap-8 px-5 py-10 sm:px-8 lg:grid-cols-[minmax(0,1.45fr)_minmax(12rem,0.55fr)] lg:items-center lg:gap-10 lg:px-10 lg:py-12">
          <div>
            <h2 id="engagements-titre" className="sr-only">
              Nos engagements
            </h2>
            <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
              {pillars.map((pillar) => (
                <li key={pillar.title} className="flex items-start gap-3">
                  <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-full border border-white/25 text-ags-ochre">
                    <pillar.icon className="size-4.5" strokeWidth={1.5} />
                  </span>
                  <p className="pt-1.5 text-[0.85rem] leading-snug font-medium text-ags-cream/95">
                    {pillar.title}
                  </p>
                </li>
              ))}
            </ul>
          </div>
          <p className="font-script text-right text-[1.85rem] leading-tight text-white/95 sm:text-3xl lg:text-[2.35rem]">
            La terre au cœur de nos projets
          </p>
        </div>
      </section>
    </>
  )
}
