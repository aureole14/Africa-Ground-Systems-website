import type { Metadata } from "next"
import { ProjectsView } from "@/components/site/pages/projects-view"

export const metadata: Metadata = {
  title: "Nos réalisations",
  description:
    "Terrains de sport, golfs, espaces paysagers et ouvrages environnementaux réalisés par AGS en Afrique.",
}

export default function Page() {
  return (
    <div className="ags-page">
      <ProjectsView />
    </div>
  )
}
