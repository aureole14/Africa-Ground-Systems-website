import type { Metadata } from "next"
import { CareersView } from "@/components/site/pages/careers-view"

export const metadata: Metadata = {
  title: "Carrières",
  description:
    "Offres d'emploi et candidature spontanée : rejoignez les équipes d'Africa Ground Systems (AGS).",
}

export default function Page() {
  return (
    <div className="ags-page">
      <CareersView />
    </div>
  )
}
