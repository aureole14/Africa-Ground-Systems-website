import type { Metadata } from "next"
import { AboutView } from "@/components/site/pages/about-view"

export const metadata: Metadata = {
  title: "À propos",
  description:
    "Histoire, vision et méthode d'Africa Ground Systems (AGS) : la science du sol au cœur de l'Afrique.",
}

export default function Page() {
  return (
    <div className="ags-page">
      <AboutView />
    </div>
  )
}
