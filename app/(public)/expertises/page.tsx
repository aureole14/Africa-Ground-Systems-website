import type { Metadata } from "next"
import { ExpertisesView } from "@/components/site/pages/expertises-view"

export const metadata: Metadata = {
  title: "Nos expertises",
  description:
    "Infrastructures sportives, paysage & environnement, matériels & équipements : les pôles techniques d'AGS.",
}

export default function Page() {
  return (
    <div className="ags-page">
      <ExpertisesView />
    </div>
  )
}
