import type { Metadata } from "next"
import { Suspense } from "react"
import { ContactView } from "@/components/site/pages/contact-view"
import { ContactViewWithQuery } from "@/components/site/pages/contact-view-with-query"

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Parlez de votre projet avec AGS : demande de devis, étude de sol, aménagement sportif ou paysager.",
}

export default function Page() {
  return (
    <div className="ags-page">
      {/* Le titre d'un projet peut être transmis par ?projet= (fiche Réalisations). */}
      <Suspense fallback={<ContactView />}>
        <ContactViewWithQuery />
      </Suspense>
    </div>
  )
}
