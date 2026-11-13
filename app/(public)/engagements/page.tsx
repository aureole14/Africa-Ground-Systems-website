import type { Metadata } from "next"
import { EngagementsView } from "@/components/site/pages/engagements-view"

export const metadata: Metadata = {
  title: "Nos engagements",
  description:
    "Qualité, sols, eau et biodiversité, sécurité et transmission : les engagements qui guident les chantiers AGS.",
}

export default function Page() {
  return (
    <div className="ags-page">
      <EngagementsView />
    </div>
  )
}
